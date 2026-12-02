export interface EmailValidationResult {
  valid: boolean;
  error?: string;
  suggestion?: string;
  reason?:
    | 'empty'
    | 'syntax'
    | 'typo'
    | 'disposable'
    | 'fake_pattern'
    | 'mismatch'
    | 'no_mx';
}

export const KNOWN_VALID_EMAIL_DOMAINS = new Set([
  'gmail.com',
  'googlemail.com',
  'yahoo.com',
  'yahoo.co.in',
  'yahoo.co.uk',
  'outlook.com',
  'hotmail.com',
  'live.com',
  'msn.com',
  'icloud.com',
  'me.com',
  'mac.com',
  'proton.me',
  'protonmail.com',
  'zoho.com',
  'zohomail.in',
  'rediffmail.com',
  'aol.com',
  'gmx.com',
  'fastmail.com',
]);

export const DOMAIN_TYPO_SUGGESTIONS: Record<string, string> = {
  'gamil.com': 'gmail.com',
  'gmial.com': 'gmail.com',
  'gmal.com': 'gmail.com',
  'gmaill.com': 'gmail.com',
  'gmai.com': 'gmail.com',
  'gnail.com': 'gmail.com',
  'gimail.com': 'gmail.com',
  'gmil.com': 'gmail.com',
  'gmail.co': 'gmail.com',
  'gmail.cm': 'gmail.com',
  'gmail.om': 'gmail.com',
  'gmail.con': 'gmail.com',
  'gmail.cmo': 'gmail.com',
  'gmail.comm': 'gmail.com',
  'gmail.in': 'gmail.com',
  'gmaul.com': 'gmail.com',
  'yaho.com': 'yahoo.com',
  'yahooo.com': 'yahoo.com',
  'yhoo.com': 'yahoo.com',
  'yahho.com': 'yahoo.com',
  'yaho.co.in': 'yahoo.co.in',
  'yahoo.con': 'yahoo.com',
  'yahoo.cm': 'yahoo.com',
  'hotmal.com': 'hotmail.com',
  'hotmai.com': 'hotmail.com',
  'hotamil.com': 'hotmail.com',
  'homail.com': 'hotmail.com',
  'hotmil.com': 'hotmail.com',
  'hotmail.con': 'hotmail.com',
  'hotmail.cm': 'hotmail.com',
  'outlok.com': 'outlook.com',
  'outllok.com': 'outlook.com',
  'outloo.com': 'outlook.com',
  'outlook.con': 'outlook.com',
  'iclod.com': 'icloud.com',
  'icoud.com': 'icloud.com',
  'icloud.con': 'icloud.com',
  'protonmal.com': 'protonmail.com',
  'protomail.com': 'protonmail.com',
  'protonmail.con': 'protonmail.com',
  'rediffmal.com': 'rediffmail.com',
  'redifmail.com': 'rediffmail.com',
  'live.con': 'live.com',
  'msn.con': 'msn.com',
};

export const DISPOSABLE_OR_DUMMY_DOMAINS = new Set([
  'example.com',
  'example.org',
  'example.net',
  'test.com',
  'test.org',
  'test.net',
  'test.in',
  'fake.com',
  'fake.org',
  'invalid.com',
  'dummy.com',
  'sample.com',
  'localhost',
  'mailinator.com',
  'mailinator.net',
  'yopmail.com',
  'yopmail.fr',
  'yopmail.net',
  'tempmail.com',
  'temp-mail.org',
  'temp-mail.io',
  '10minutemail.com',
  '10minutemail.net',
  'guerrillamail.com',
  'guerrillamail.net',
  'guerrillamail.org',
  'sharklasers.com',
  'grr.la',
  'getnada.com',
  'nada.email',
  'trashmail.com',
  'trashmail.net',
  'fakeinbox.com',
  'dispostable.com',
  'maildrop.cc',
  'throwawaymail.com',
  'mintemail.com',
  'emailondeck.com',
  'mohmal.com',
  'mytemp.email',
  'burnermail.io',
  'mailnesia.com',
  'abc.com',
  'xyz.com',
  'asdf.com',
  'qwerty.com',
  '123.com',
  'none.com',
  'na.com',
  'noemail.com',
]);

const FAKE_LOCAL_PARTS = new Set([
  'fake',
  'noemail',
  'no-email',
  'none',
  'null',
  'na',
  'n/a',
  'asdf',
  'asdfg',
  'asdfgh',
  'qwerty',
  'xyz',
  'abc',
  'abcd',
  'test',
  'testing',
  'dummy',
  'invalid',
  'anonymous',
  'nobody',
]);

export const STANDARD_EMAIL_REGEX =
  /^[a-z0-9](?:[a-z0-9_%+-]*(?:\.[a-z0-9_%+-]+)*)@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*\.[a-z]{2,24}$/i;

export function normalizeEmailInput(raw: string): string {
  return String(raw || '')
    .replace(/[\r\n\0\u0000-\u001F\u007F]+/g, '')
    .trim()
    .toLowerCase();
}

export function isValidStandardEmailFormat(rawEmail: string): boolean {
  const email = normalizeEmailInput(rawEmail);
  if (!email || email.length > 180) return false;
  const [localPart = '', domainPart = ''] = email.split('@');
  if (!localPart || localPart.length > 64 || !domainPart || domainPart.length > 120) {
    return false;
  }
  return STANDARD_EMAIL_REGEX.test(email);
}

export function validateEmailAddressStrict(
  rawEmail: string,
  confirmEmail?: string
): EmailValidationResult {
  const email = normalizeEmailInput(rawEmail);

  if (!email) {
    return {
      valid: false,
      reason: 'empty',
      error: 'Please enter your email address before submitting.',
    };
  }

  if (email.length > 180 || /\s/.test(email)) {
    return {
      valid: false,
      reason: 'syntax',
      error:
        'Invalid email format — please recheck your email address (spaces or invalid characters are not allowed).',
    };
  }

  const parts = email.split('@');
  if (parts.length !== 2) {
    return {
      valid: false,
      reason: 'syntax',
      error:
        'Invalid email format — please recheck your email address and use a standard format like name@gmail.com.',
    };
  }

  const [localPart, domainPart] = parts;

  if (
    !localPart ||
    localPart.length > 64 ||
    localPart.startsWith('.') ||
    localPart.endsWith('.') ||
    localPart.includes('..') ||
    !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/i.test(localPart)
  ) {
    return {
      valid: false,
      reason: 'syntax',
      error:
        'Invalid email format — please recheck your email address (the part before @ looks invalid).',
    };
  }

  if (
    !domainPart ||
    domainPart.length > 120 ||
    domainPart.startsWith('.') ||
    domainPart.endsWith('.') ||
    domainPart.includes('..') ||
    !domainPart.includes('.')
  ) {
    return {
      valid: false,
      reason: 'syntax',
      error:
        'Invalid email format — please recheck your email address and include a valid domain such as gmail.com.',
    };
  }

  const domainLabels = domainPart.split('.');
  const tld = domainLabels[domainLabels.length - 1] || '';
  if (
    !/^[a-z]{2,24}$/i.test(tld) ||
    domainLabels.some(
      (lbl) => !lbl || lbl.startsWith('-') || lbl.endsWith('-') || !/^[a-z0-9-]+$/i.test(lbl)
    ) ||
    !STANDARD_EMAIL_REGEX.test(email)
  ) {
    return {
      valid: false,
      reason: 'syntax',
      error:
        'Invalid email format — please recheck your email address (e.g. name@domain.com) before submitting.',
    };
  }

  // Common provider typo suggestion
  const suggestedDomain = DOMAIN_TYPO_SUGGESTIONS[domainPart];
  if (suggestedDomain) {
    const suggestion = `${localPart}@${suggestedDomain}`;
    return {
      valid: false,
      reason: 'typo',
      suggestion,
      error: `Please check your email address — did you mean "${suggestion}"?`,
    };
  }

  // Disposable or dummy domain block
  if (DISPOSABLE_OR_DUMMY_DOMAINS.has(domainPart)) {
    return {
      valid: false,
      reason: 'disposable',
      error: `Please enter your real personal or work email address ("@${domainPart}" cannot be used for registration).`,
    };
  }

  // Subdomains of disposable providers (e.g. sub.mailinator.com)
  for (const blocked of DISPOSABLE_OR_DUMMY_DOMAINS) {
    if (domainPart.endsWith(`.${blocked}`)) {
      return {
        valid: false,
        reason: 'disposable',
        error: `Please enter a valid personal or work email address ("@${domainPart}" is blocked).`,
      };
    }
  }

  // Obvious dummy/placeholder patterns
  const cleanLocalAlpha = localPart.replace(/[^a-z0-9]/g, '');
  const domainMain = domainLabels[0] || '';
  if (
    FAKE_LOCAL_PARTS.has(localPart) ||
    FAKE_LOCAL_PARTS.has(cleanLocalAlpha) ||
    /^(.)\1{4,}$/.test(cleanLocalAlpha) ||
    /^\d{5,}$/.test(cleanLocalAlpha) ||
    (cleanLocalAlpha.length <= 4 && cleanLocalAlpha === domainMain)
  ) {
    return {
      valid: false,
      reason: 'fake_pattern',
      error:
        'Please check your email address — enter your genuine active email address so we can send confirmations and respond to your query.',
    };
  }

  if (typeof confirmEmail === 'string') {
    const normalizedConfirm = normalizeEmailInput(confirmEmail);
    if (!normalizedConfirm || normalizedConfirm !== email) {
      return {
        valid: false,
        reason: 'mismatch',
        error:
          'Please check your email address — Email Address and Confirm Email Address do not match.',
      };
    }
  }

  return { valid: true };
}

export async function validateUserEmailWithServer(
  email: string,
  confirmEmail?: string
): Promise<EmailValidationResult> {
  const localCheck = validateEmailAddressStrict(email, confirmEmail);
  if (!localCheck.valid) {
    return localCheck;
  }

  const normalized = normalizeEmailInput(email);
  const domain = normalized.split('@')[1] || '';
  if (KNOWN_VALID_EMAIL_DOMAINS.has(domain)) {
    return { valid: true };
  }

  try {
    const resp = await fetch('/api/validate-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: normalized }),
      signal: AbortSignal.timeout(4500),
    });
    const data = (await resp.json().catch(() => null)) as EmailValidationResult | null;
    if (data && typeof data.valid === 'boolean') {
      return data;
    }
  } catch {
    // If validation endpoint times out offline, rely on client strict syntax/disposable checks.
  }

  return localCheck;
}
