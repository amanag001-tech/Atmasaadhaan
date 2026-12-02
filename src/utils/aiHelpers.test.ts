import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGeminiModelChain,
  buildSanctuarySystemInstruction,
  ensureWavAudioBase64,
  FALLBACK_GEMINI_TEXT_MODEL,
  formatGeminiApiError,
  isTransientGeminiError,
  normalizeAiRoutePath,
  normalizeGeminiChatHistory,
  parseGeminiJsonResponse,
  PRIMARY_GEMINI_TEXT_MODEL,
  resolveRouteChips,
  runWithGeminiModelFallback,
  sanitizeRecommendationPayload,
  SECONDARY_GEMINI_TEXT_MODEL,
} from './aiHelpers';

test('normalizeAiRoutePath accepts valid portal paths and strips hash prefixes', () => {
  assert.equal(normalizeAiRoutePath('#/yoga-ttc'), 'yoga-ttc');
  assert.equal(normalizeAiRoutePath('Pranayama'), 'pranayama');
  assert.equal(normalizeAiRoutePath('personal-sound-healing'), 'personal-sound-healing');
  assert.equal(normalizeAiRoutePath('unknown-malicious-route'), null);
});

test('resolveRouteChips deduplicates and limits suggested navigation routes to 3', () => {
  const chips = resolveRouteChips([
    'yoga-ttc',
    'yoga-ttc',
    'bad-route',
    'personal-pranayama',
    'sunday',
    'contact-us',
    'books',
  ]);
  assert.equal(chips.length, 3);
  assert.deepEqual(
    chips.map((c) => c.path),
    ['yoga-ttc', 'personal-pranayama', 'contact-us']
  );
});

test('buildSanctuarySystemInstruction embeds courses, discount policy, books, INR conversion, and contact details', () => {
  const prompt = buildSanctuarySystemInstruction();
  assert.ok(prompt.includes('Yoga TTC'));
  assert.ok(prompt.includes('Pranayama TTC'));
  assert.ok(prompt.includes('atmasaadhaan@gmail.com'));
  assert.ok(prompt.includes('₹94 per $1 USD'));
  assert.ok(prompt.includes('10% discount'));
  assert.ok(prompt.includes('Lal-Kitab'));
  assert.ok(prompt.includes('6:30 PM IST'));
  assert.ok(prompt.includes('Pranashastra: Breath | Bandha | Inner Vision'));
  assert.ok(prompt.includes('Mudrashastra: The Science of Sacred Gestures'));
});

test('sanitizeRecommendationPayload anchors to authentic course and session definitions', () => {
  const sanitized = sanitizeRecommendationPayload({
    coursePath: 'yoga-ttc',
    tierLabel: '300hr',
    sessionPath: 'personal-meditation',
    reason: 'Deepens posture and meditation discipline.',
    dailyPracticeTip: 'Practice 10 minutes at sunrise.',
    pranayamaFocus: 'Bhramari',
  });
  assert.equal(sanitized.coursePath, 'yoga-ttc');
  assert.equal(sanitized.tierLabel, '300hr Advanced TTC');
  assert.equal(sanitized.sessionPath, 'personal-meditation');
  assert.equal(sanitized.pranayamaFocus, 'Bhramari');

  const fallback = sanitizeRecommendationPayload({
    coursePath: 'nonexistent',
    sessionPath: 'nonexistent',
  });
  assert.equal(fallback.coursePath, 'pranayama');
  assert.equal(fallback.sessionPath, 'personal-pranayama');
});

test('formatGeminiApiError handles missing key, quota, auth, not-found, and 503 UNAVAILABLE JSON errors cleanly', () => {
  assert.equal(formatGeminiApiError(new Error('GEMINI_API_KEY_MISSING')).status, 503);
  assert.equal(formatGeminiApiError(new Error('429 RESOURCE_EXHAUSTED')).status, 429);
  assert.equal(formatGeminiApiError(new Error('403 PERMISSION_DENIED')).status, 403);
  assert.equal(formatGeminiApiError(new Error('404 NOT_FOUND')).status, 404);

  const raw503 = new Error(
    '{"error":{"code":503,"message":"This model is currently experiencing high demand. Spikes in demand are usually temporary. Please try again later.","status":"UNAVAILABLE"}}'
  );
  const formatted503 = formatGeminiApiError(raw503);
  assert.equal(formatted503.status, 503);
  assert.ok(!formatted503.message.includes('{'));
  assert.ok(formatted503.message.toLowerCase().includes('high demand'));
  assert.ok(formatted503.message.includes('Retry'));
});

test('isTransientGeminiError classifies 503 UNAVAILABLE as transient and client/quota errors as non-transient', () => {
  const raw503 = new Error(
    '{"error":{"code":503,"message":"This model is currently experiencing high demand.","status":"UNAVAILABLE"}}'
  );
  assert.equal(isTransientGeminiError(raw503), true);
  assert.equal(isTransientGeminiError(new Error('fetch failed ECONNRESET')), true);
  assert.equal(isTransientGeminiError(new Error('429 RESOURCE_EXHAUSTED')), false);
  assert.equal(isTransientGeminiError(new Error('403 PERMISSION_DENIED')), false);
  assert.equal(isTransientGeminiError(new Error('404 NOT_FOUND')), false);
  assert.equal(isTransientGeminiError(new Error('GEMINI_API_KEY_MISSING')), false);
});

test('runWithGeminiModelFallback retries transient 503 errors and falls back to secondary model', async () => {
  const calls: string[] = [];
  const result = await runWithGeminiModelFallback(
    [PRIMARY_GEMINI_TEXT_MODEL, FALLBACK_GEMINI_TEXT_MODEL],
    async (model) => {
      calls.push(model);
      if (model === PRIMARY_GEMINI_TEXT_MODEL) {
        throw new Error(
          '{"error":{"code":503,"message":"This model is currently experiencing high demand.","status":"UNAVAILABLE"}}'
        );
      }
      return `ok-from-${model}`;
    },
    { attemptsPerModel: 2, baseDelayMs: 0 }
  );

  assert.equal(result, `ok-from-${FALLBACK_GEMINI_TEXT_MODEL}`);
  assert.deepEqual(calls, [
    PRIMARY_GEMINI_TEXT_MODEL,
    PRIMARY_GEMINI_TEXT_MODEL,
    FALLBACK_GEMINI_TEXT_MODEL,
  ]);
});

test('runWithGeminiModelFallback does not retry or fall back on non-transient 403 errors', async () => {
  const calls: string[] = [];
  await assert.rejects(
    () =>
      runWithGeminiModelFallback(
        [PRIMARY_GEMINI_TEXT_MODEL, FALLBACK_GEMINI_TEXT_MODEL],
        async (model) => {
          calls.push(model);
          throw new Error('403 PERMISSION_DENIED');
        },
        { attemptsPerModel: 3, baseDelayMs: 0 }
      ),
    /PERMISSION_DENIED/
  );
  assert.deepEqual(calls, [PRIMARY_GEMINI_TEXT_MODEL]);
});

test('runWithGeminiModelFallback advances immediately to fallback models on 404 NOT_FOUND', async () => {
  const calls: string[] = [];
  const chain = [
    PRIMARY_GEMINI_TEXT_MODEL,
    FALLBACK_GEMINI_TEXT_MODEL,
    SECONDARY_GEMINI_TEXT_MODEL,
  ];
  const result = await runWithGeminiModelFallback(
    chain,
    async (model) => {
      calls.push(model);
      if (model !== SECONDARY_GEMINI_TEXT_MODEL) {
        throw new Error('404 NOT_FOUND: model not available');
      }
      return 'ok-from-secondary';
    },
    { attemptsPerModel: 3, baseDelayMs: 0 }
  );

  assert.equal(result, 'ok-from-secondary');
  assert.deepEqual(calls, chain);
});

test('parseGeminiJsonResponse strips markdown code fences and parses JSON safely', () => {
  const parsed = parseGeminiJsonResponse<{ reply: string }>(
    '```json\n{"reply":"Namaste"}\n```'
  );
  assert.equal(parsed.reply, 'Namaste');
});

test('ensureWavAudioBase64 preserves existing RIFF WAV and wraps raw PCM with WAV header', () => {
  const wavPrefix = Buffer.from('RIFF\x24\x00\x00\x00WAVEfmt ', 'ascii').toString('base64');
  const existing = ensureWavAudioBase64(wavPrefix, 'audio/wav');
  assert.equal(existing.audioBase64, wavPrefix);

  const rawPcm = Buffer.from([0, 1, 2, 3, 4, 5, 6, 7]).toString('base64');
  const wrapped = ensureWavAudioBase64(rawPcm, 'audio/L16;rate=24000');
  const outBuf = Buffer.from(wrapped.audioBase64, 'base64');
  assert.equal(outBuf.subarray(0, 4).toString('ascii'), 'RIFF');
  assert.equal(outBuf.subarray(8, 12).toString('ascii'), 'WAVE');
  assert.equal(outBuf.length, 44 + 8);
});

test('buildGeminiModelChain prioritizes env override and deduplicates models', () => {
  assert.deepEqual(
    buildGeminiModelChain(
      [PRIMARY_GEMINI_TEXT_MODEL, FALLBACK_GEMINI_TEXT_MODEL, SECONDARY_GEMINI_TEXT_MODEL],
      FALLBACK_GEMINI_TEXT_MODEL
    ),
    [FALLBACK_GEMINI_TEXT_MODEL, PRIMARY_GEMINI_TEXT_MODEL, SECONDARY_GEMINI_TEXT_MODEL]
  );
});

test('normalizeGeminiChatHistory enforces alternating user/model turns and strips trailing unanswered user turns', () => {
  const normalized = normalizeGeminiChatHistory([
    { role: 'model', text: 'Welcome greeting' },
    { role: 'user', text: 'First question' },
    { role: 'model', text: 'First answer' },
    { role: 'user', text: 'Failed attempt 1' },
    { role: 'user', text: 'Failed attempt 2' },
  ]);
  assert.deepEqual(normalized, [
    { role: 'user', text: 'First question', parts: [{ text: 'First question' }] }.parts
      ? { role: 'user', parts: [{ text: 'First question' }] }
      : { role: 'user', parts: [] },
    { role: 'model', parts: [{ text: 'First answer' }] },
  ]);
});

test('runWithGeminiModelFallback advances immediately to next model when primary times out', async () => {
  const calls: string[] = [];
  const result = await runWithGeminiModelFallback(
    [PRIMARY_GEMINI_TEXT_MODEL, SECONDARY_GEMINI_TEXT_MODEL],
    async (model) => {
      calls.push(model);
      if (model === PRIMARY_GEMINI_TEXT_MODEL) {
        await new Promise((r) => setTimeout(r, 80));
        return 'too-late';
      }
      return 'fast-fallback-reply';
    },
    { attemptsPerModel: 2, baseDelayMs: 0, attemptTimeoutMs: 20 }
  );

  assert.equal(result, 'fast-fallback-reply');
  assert.deepEqual(calls, [PRIMARY_GEMINI_TEXT_MODEL, SECONDARY_GEMINI_TEXT_MODEL]);
});

test('parseGeminiJsonResponse extracts JSON from preamble/epilogue and rejects invalid text with SyntaxError', () => {
  const parsed = parseGeminiJsonResponse<{ coursePath: string }>(
    'Here is your guidance:\n```json\n{"coursePath":"yoga-ttc"}\n```\nNamaste!'
  );
  assert.equal(parsed.coursePath, 'yoga-ttc');

  assert.throws(
    () => parseGeminiJsonResponse('Not valid JSON at all'),
    SyntaxError
  );
});

test('runWithGeminiModelFallback falls back cleanly when primary returns malformed JSON or empty text', async () => {
  const calls: string[] = [];
  const result = await runWithGeminiModelFallback(
    [PRIMARY_GEMINI_TEXT_MODEL, SECONDARY_GEMINI_TEXT_MODEL],
    async (model) => {
      calls.push(model);
      if (model === PRIMARY_GEMINI_TEXT_MODEL) {
        return parseGeminiJsonResponse<{ ok: boolean }>('corrupted output');
      }
      return { ok: true };
    },
    { attemptsPerModel: 2, baseDelayMs: 0 }
  );

  assert.deepEqual(result, { ok: true });
  assert.deepEqual(calls, [PRIMARY_GEMINI_TEXT_MODEL, SECONDARY_GEMINI_TEXT_MODEL]);
});

