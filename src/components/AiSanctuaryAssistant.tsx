import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Compass,
  Download,
  Headphones,
  Loader2,
  RefreshCw,
  Sparkles,
  Volume2,
  Wind,
} from 'lucide-react';
import { PagePath } from '../types';
import { SanctuaryRecommendation } from '../utils/aiHelpers';

interface AiSanctuaryAssistantProps {
  onNavigate: (path: PagePath, preselectId?: string) => void;
}

const INTENTIONS = [
  'Stress Relief, Nervous System Calm & Better Sleep',
  'Breath Mastery, Vitality & Pranayama Depth',
  'Become a Certified Yoga or Meditation Teacher',
  'Energy Healing (Reiki, Chakra & Sound)',
  'Kundalini Awakening & Deeper Inner Clarity',
  'Yoga Postures, Flexibility & Mobility',
  'Meditation, Concentration & Emotional Balance',
  'Yoga Nidra, Rest & Relaxation',
  'Reiki Training & Personal Energy Practice',
  'Chakra Awareness & Grounding',
  'Sound Healing & Relaxation',
  'Kundalini Yoga or Activation Facilitator Training',
  'Mindfulness & Daily Awareness',
  'Swar Vigyan & Breath Awareness',
  'Astrology & Spiritual Self-Reflection',
  'Personal Mentorship & Spiritual Growth',
  'Other — describe your goal below',
];

const PRACTICE_STYLES = [
  'Yoga Nidra Deep Relaxation',
  'Pranayama & Conscious Breath',
  'Chakra Stillness & Grounding',
  'Kundalini & Inner Silence',
];

const VOICE_OPTIONS = [
  { id: 'Kore', label: 'Kore · Serene Contemplative' },
  { id: 'Zephyr', label: 'Zephyr · Gentle Breath' },
  { id: 'Charon', label: 'Charon · Deep Grounded' },
  { id: 'Puck', label: 'Puck · Light & Clear' },
] as const;

const DURATION_OPTIONS = [
  'Short (~1 min)',
  'Standard (~2 min)',
  'Extended (~3 min)',
] as const;

export const AiSanctuaryAssistant: React.FC<AiSanctuaryAssistantProps> = ({
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<'pathway' | 'audio'>('pathway');

  // Pathway Recommender State
  const [intention, setIntention] = useState(INTENTIONS[0]);
  const [customGoal, setCustomGoal] = useState('');
  const [experience, setExperience] = useState('Beginner');
  const [dailyMinutes, setDailyMinutes] = useState('20 minutes daily');
  const [recLoading, setRecLoading] = useState(false);
  const [recError, setRecError] = useState('');
  const [recommendation, setRecommendation] =
    useState<SanctuaryRecommendation | null>(null);

  // Guided Meditation Audio State
  const [practiceType, setPracticeType] = useState(PRACTICE_STYLES[0]);
  const [audioFocus, setAudioFocus] = useState(
    'Releasing daily tension and resting in inner peace'
  );
  const [voiceName, setVoiceName] = useState<string>('Kore');
  const [durationLabel, setDurationLabel] = useState<string>(DURATION_OPTIONS[1]);
  const [audioLoading, setAudioLoading] = useState(false);
  const [audioError, setAudioError] = useState('');
  const [audioResult, setAudioResult] = useState<{
    title: string;
    script: string;
    audioUrl: string;
    voiceName: string;
  } | null>(null);

  useEffect(() => {
    return () => {
      if (audioResult?.audioUrl) {
        URL.revokeObjectURL(audioResult.audioUrl);
      }
    };
  }, [audioResult]);

  const runRecommend = async () => {
    setRecLoading(true);
    setRecError('');

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 45000);

    try {
      const resp = await fetch('/api/ai/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({ intention: [intention, customGoal.trim()].filter(Boolean).join(' — '), experience, dailyMinutes }),
      });
      const rawText = await resp.text();
      let data: { error?: unknown; recommendation?: unknown } = {};
      try {
        data = rawText ? (JSON.parse(rawText) as typeof data) : {};
      } catch {
        data = {};
      }
      if (!resp.ok) {
        const plainFallback =
          rawText && !rawText.trim().startsWith('<') && rawText.trim().length <= 220
            ? rawText.trim()
            : '';
        throw new Error(
          typeof data?.error === 'string' && data.error.trim()
            ? data.error.trim()
            : plainFallback
            ? plainFallback
            : resp.status === 504
            ? 'The AI recommender timed out on the server. Please tap Retry.'
            : `Unable to generate pathway recommendation (HTTP ${resp.status}).`
        );
      }
      setRecommendation(data.recommendation as SanctuaryRecommendation);
    } catch (err) {
      const isAbort = err instanceof DOMException && err.name === 'AbortError';
      setRecError(
        isAbort
          ? 'The AI recommender timed out. Please tap Try Again.'
          : err instanceof Error
          ? err.message
          : 'Unable to generate pathway recommendation.'
      );
    } finally {
      window.clearTimeout(timeoutId);
      setRecLoading(false);
    }
  };

  const handleRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    await runRecommend();
  };

  const synthesizeAudio = async (
    targetPractice: string,
    targetFocus: string
  ) => {
    setAudioLoading(true);
    setAudioError('');

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 45000);

    try {
      const resp = await fetch('/api/ai/meditation-audio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          practiceType: targetPractice,
          focus: targetFocus,
          voiceName,
          durationLabel,
        }),
      });
      const rawText = await resp.text();
      let data: {
        error?: unknown;
        audioBase64?: unknown;
        mimeType?: string;
        title?: unknown;
        script?: unknown;
        voiceName?: unknown;
      } = {};
      try {
        data = rawText ? (JSON.parse(rawText) as typeof data) : {};
      } catch {
        data = {};
      }
      if (!resp.ok) {
        const plainFallback =
          rawText && !rawText.trim().startsWith('<') && rawText.trim().length <= 220
            ? rawText.trim()
            : '';
        throw new Error(
          typeof data?.error === 'string' && data.error.trim()
            ? data.error.trim()
            : plainFallback
            ? plainFallback
            : resp.status === 504
            ? 'Guided meditation audio timed out on the server. Please tap Try Again.'
            : `Unable to synthesize guided meditation audio (HTTP ${resp.status}).`
        );
      }

      const raw = atob(String(data.audioBase64 || ''));
      const bytes = new Uint8Array(raw.length);
      for (let i = 0; i < raw.length; i++) {
        bytes[i] = raw.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: data.mimeType || 'audio/wav' });
      const url = URL.createObjectURL(blob);

      setAudioResult((prev) => {
        if (prev?.audioUrl) URL.revokeObjectURL(prev.audioUrl);
        return {
          title: String(data.title || targetPractice),
          script: String(data.script || ''),
          audioUrl: url,
          voiceName: String(data.voiceName || voiceName),
        };
      });
    } catch (err) {
      const isAbort = err instanceof DOMException && err.name === 'AbortError';
      setAudioError(
        isAbort
          ? 'Guided meditation audio generation timed out. Please tap Try Again.'
          : err instanceof Error
          ? err.message
          : 'Unable to synthesize guided meditation audio.'
      );
    } finally {
      window.clearTimeout(timeoutId);
      setAudioLoading(false);
    }
  };

  const handleGenerateAudio = async (e: React.FormEvent) => {
    e.preventDefault();
    await synthesizeAudio(practiceType, audioFocus);
  };

  const handleLaunchAudioFromRecommendation = () => {
    if (!recommendation) return;
    const nextPractice = recommendation.courseTitle.toLowerCase().includes('pranayama')
      ? PRACTICE_STYLES[1]
      : recommendation.courseTitle.toLowerCase().includes('chakra')
      ? PRACTICE_STYLES[2]
      : PRACTICE_STYLES[0];
    const nextFocus = recommendation.pranayamaFocus || intention;
    setPracticeType(nextPractice);
    setAudioFocus(nextFocus);
    setActiveTab('audio');
    void synthesizeAudio(nextPractice, nextFocus);
  };

  return (
    <section
      id="ai-sadhana-studio"
      className="max-w-7xl mx-auto px-5 lg:px-12 py-12 lg:py-16"
      data-testid="ai-sanctuary-assistant"
    >
      <div className="bg-surface-container rounded-3xl border border-primary/25 p-6 sm:p-8 lg:p-10 shadow-xl flex flex-col gap-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-widest text-secondary inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Spiritual Companion</span>
            </span>
            <h2 className="font-serif text-3xl lg:text-4xl font-medium text-on-surface leading-tight">
              Personalized Sadhana &amp; Guided Audio Studio
            </h2>
            <p className="text-sm text-on-surface-variant">
              Receive a tailored course and 1-on-1 session recommendation, or generate an instant voice-guided meditation &amp; breathwork audio session.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-full bg-surface-container-low border border-outline-variant/20 self-start">
            <button
              type="button"
              onClick={() => setActiveTab('pathway')}
              className={`px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                activeTab === 'pathway'
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>AI Pathway Guide</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('audio')}
              className={`px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                activeTab === 'audio'
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Headphones className="w-3.5 h-3.5" />
              <span>AI Guided Audio (TTS)</span>
            </button>
          </div>
        </div>

        {activeTab === 'pathway' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleRecommend}
              className="lg:col-span-5 bg-surface-container-low rounded-2xl p-5 border border-outline-variant/20 flex flex-col gap-4"
            >
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="ai-intention"
                  className="text-xs font-semibold text-on-surface"
                >
                  What are you seeking most right now?
                </label>
                <select
                  id="ai-intention"
                  value={intention}
                  onChange={(e) => setIntention(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-surface-container border border-outline-variant/25 text-xs sm:text-sm text-on-surface focus:outline-none focus:border-primary"
                >
                  {INTENTIONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex flex-col gap-1 text-xs font-semibold">Tell us more about your goal (optional)<textarea maxLength={1000} value={customGoal} onChange={e => setCustomGoal(e.target.value)} className="p-3 rounded-xl bg-surface-container border border-outline-variant/25" placeholder="Describe what you would like support with" /></label>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="ai-experience"
                    className="text-xs font-semibold text-on-surface"
                  >
                    Experience
                  </label>
                  <select
                    id="ai-experience"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="px-3 py-2.5 rounded-xl bg-surface-container border border-outline-variant/25 text-xs sm:text-sm text-on-surface focus:outline-none focus:border-primary"
                  >
                    <option>Beginner</option>
                    <option>Intermediate Practitioner</option>
                    <option>Certified Teacher / Healer</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="ai-daily-time"
                    className="text-xs font-semibold text-on-surface"
                  >
                    Daily Practice Time
                  </label>
                  <select
                    id="ai-daily-time"
                    value={dailyMinutes}
                    onChange={(e) => setDailyMinutes(e.target.value)}
                    className="px-3 py-2.5 rounded-xl bg-surface-container border border-outline-variant/25 text-xs sm:text-sm text-on-surface focus:outline-none focus:border-primary"
                  >
                    <option>10–15 minutes daily</option>
                    <option>20 minutes daily</option>
                    <option>45–60 minutes daily</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={recLoading}
                className="w-full py-3 rounded-full bg-primary-container text-on-primary text-xs font-bold uppercase tracking-wider hover:bg-secondary-container hover:text-on-secondary-container disabled:opacity-60 transition-colors inline-flex items-center justify-center gap-2"
              >
                {recLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Crafting Your Pathway...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Get Pathway Recommendation</span>
                  </>
                )}
              </button>

              {recError && (
                <div
                  role="alert"
                  className="rounded-xl bg-error-container/25 border border-error/40 px-3 py-2.5 text-xs text-error flex items-start justify-between gap-2"
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{recError}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => void runRecommend()}
                    className="text-[11px] font-semibold underline shrink-0 inline-flex items-center gap-1 hover:opacity-80"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Retry</span>
                  </button>
                </div>
              )}
            </form>

            <div className="lg:col-span-7 bg-surface-container-low rounded-2xl p-6 border border-outline-variant/20 min-h-[250px] flex flex-col justify-center">
              {recommendation ? (
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-tertiary">
                      Recommended AtmaSaadhaan Path
                    </span>
                    <span className="text-xs font-semibold text-secondary">
                      {recommendation.tierLabel}
                    </span>
                  </div>

                  <p className="text-sm text-on-surface leading-relaxed">
                    {recommendation.reason}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-surface-container border border-outline-variant/20 flex flex-col gap-1">
                      <span className="text-[11px] font-bold uppercase text-primary inline-flex items-center gap-1">
                        <Wind className="w-3.5 h-3.5" />
                        <span>Pranayama Focus</span>
                      </span>
                      <span className="text-xs text-on-surface-variant">
                        {recommendation.pranayamaFocus}
                      </span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-surface-container border border-outline-variant/20 flex flex-col gap-1">
                      <span className="text-[11px] font-bold uppercase text-tertiary">
                        Daily Sadhana Habit
                      </span>
                      <span className="text-xs text-on-surface-variant">
                        {recommendation.dailyPracticeTip}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => onNavigate(recommendation.coursePath)}
                      className="px-4 py-2.5 rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>View {recommendation.courseTitle}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate(recommendation.sessionPath)}
                      className="px-4 py-2.5 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-variant transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>{recommendation.sessionTitle}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleLaunchAudioFromRecommendation}
                      className="px-4 py-2.5 rounded-full bg-tertiary/15 border border-tertiary/35 text-tertiary text-xs font-semibold hover:bg-tertiary hover:text-on-tertiary transition-colors inline-flex items-center gap-1.5"
                    >
                      <Headphones className="w-3.5 h-3.5" />
                      <span>Generate Guided Audio</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-start gap-2 text-on-surface-variant">
                  <Compass className="w-7 h-7 text-primary/80" />
                  <h3 className="font-serif text-xl text-on-surface font-medium">
                    Not sure where to begin?
                  </h3>
                  <p className="text-sm leading-relaxed">
                    Select your spiritual intention, experience level, and daily rhythm on the left. AtmaSaadhaan AI will recommend the best matching TTC program, 1-on-1 personal session, and breath practice—and let you generate a custom guided audio session.
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleGenerateAudio}
              className="lg:col-span-5 bg-surface-container-low rounded-2xl p-5 border border-outline-variant/20 flex flex-col gap-4"
            >
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="ai-audio-style"
                  className="text-xs font-semibold text-on-surface"
                >
                  Practice Tradition
                </label>
                <select
                  id="ai-audio-style"
                  value={practiceType}
                  onChange={(e) => setPracticeType(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-surface-container border border-outline-variant/25 text-xs sm:text-sm text-on-surface focus:outline-none focus:border-primary"
                >
                  {PRACTICE_STYLES.map((style) => (
                    <option key={style} value={style}>
                      {style}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="ai-audio-voice"
                    className="text-xs font-semibold text-on-surface"
                  >
                    Voice Guide
                  </label>
                  <select
                    id="ai-audio-voice"
                    value={voiceName}
                    onChange={(e) => setVoiceName(e.target.value)}
                    className="px-3 py-2.5 rounded-xl bg-surface-container border border-outline-variant/25 text-xs sm:text-sm text-on-surface focus:outline-none focus:border-primary"
                  >
                    {VOICE_OPTIONS.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="ai-audio-duration"
                    className="text-xs font-semibold text-on-surface"
                  >
                    Session Length
                  </label>
                  <select
                    id="ai-audio-duration"
                    value={durationLabel}
                    onChange={(e) => setDurationLabel(e.target.value)}
                    className="px-3 py-2.5 rounded-xl bg-surface-container border border-outline-variant/25 text-xs sm:text-sm text-on-surface focus:outline-none focus:border-primary"
                  >
                    {DURATION_OPTIONS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="ai-audio-focus"
                  className="text-xs font-semibold text-on-surface"
                >
                  Your Personal Sankalpa / Focus
                </label>
                <input
                  id="ai-audio-focus"
                  type="text"
                  value={audioFocus}
                  onChange={(e) => setAudioFocus(e.target.value)}
                  placeholder="e.g., Calm anxiety before sleep"
                  className="px-3.5 py-2.5 rounded-xl bg-surface-container border border-outline-variant/25 text-xs sm:text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </div>

              <button
                type="submit"
                disabled={audioLoading}
                className="w-full py-3 rounded-full bg-primary-container text-on-primary text-xs font-bold uppercase tracking-wider hover:bg-secondary-container hover:text-on-secondary-container disabled:opacity-60 transition-colors inline-flex items-center justify-center gap-2"
              >
                {audioLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Composing &amp; Synthesizing Audio...</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4" />
                    <span>Generate Guided Audio Session</span>
                  </>
                )}
              </button>

              {audioError && (
                <div
                  role="alert"
                  className="rounded-xl bg-error-container/25 border border-error/40 px-3 py-2.5 text-xs text-error flex items-start justify-between gap-2"
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{audioError}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => void synthesizeAudio(practiceType, audioFocus)}
                    className="text-[11px] font-semibold underline shrink-0 inline-flex items-center gap-1 hover:opacity-80"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Retry</span>
                  </button>
                </div>
              )}
            </form>

            <div className="lg:col-span-7 bg-surface-container-low rounded-2xl p-6 border border-outline-variant/20 min-h-[250px] flex flex-col justify-center">
              {audioResult ? (
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                        Ready to Listen · Voice: {audioResult.voiceName}
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-on-surface mt-1">
                        {audioResult.title}
                      </h3>
                    </div>
                    <a
                      href={audioResult.audioUrl}
                      download={`atmasaadhaan-${practiceType
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, '-')}.wav`}
                      className="px-3.5 py-2 rounded-full bg-surface-container-high border border-outline-variant/25 text-xs font-semibold text-primary hover:border-primary/40 transition-colors inline-flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download WAV</span>
                    </a>
                  </div>

                  <audio
                    controls
                    src={audioResult.audioUrl}
                    className="w-full"
                    aria-label="Generated guided meditation audio"
                  />

                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed italic border-l-2 border-primary/40 pl-3.5">
                    {audioResult.script}
                  </p>
                </div>
              ) : (
                <div className="flex flex-col items-start gap-2 text-on-surface-variant">
                  <Headphones className="w-7 h-7 text-secondary/85" />
                  <h3 className="font-serif text-xl text-on-surface font-medium">
                    Instant Voice-Guided Meditation
                  </h3>
                  <p className="text-sm leading-relaxed">
                    Choose Yoga Nidra, Pranayama, or Chakra grounding, pick your voice guide and duration, and enter your intention. Our AI studio crafts a gentle spoken relaxation script and synthesizes peaceful audio directly in your browser.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
