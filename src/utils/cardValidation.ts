export type CardBrand =
  | 'Visa'
  | 'Mastercard'
  | 'American Express'
  | 'Discover'
  | 'RuPay'
  | 'Card';

export interface CardFormInput {
  holderName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  postalCode?: string;
}

export interface CardValidationResult {
  valid: boolean;
  brand: CardBrand;
  last4: string;
  maskedLabel: string;
  errors: Partial<Record<keyof CardFormInput, string>>;
}

export function stripCardDigits(raw: string): string {
  return String(raw || '').replace(/\D/g, '');
}

export function detectCardBrand(rawNumber: string): CardBrand {
  const digits = stripCardDigits(rawNumber);
  if (/^4/.test(digits)) return 'Visa';
  if (/^3[47]/.test(digits)) return 'American Express';
  if (/^(5[1-5]|2(?:2[2-9][1-9]|2[3-9]\d|[3-6]\d\d|7[01]\d|720))/.test(digits)) {
    return 'Mastercard';
  }
  if (/^(6011|65|64[4-9])/.test(digits)) return 'Discover';
  if (/^(60|6521|6522|81|82|508)/.test(digits)) return 'RuPay';
  return 'Card';
}

export function formatCardNumberInput(raw: string): string {
  const digits = stripCardDigits(raw).slice(0, 19);
  const brand = detectCardBrand(digits);
  if (brand === 'American Express') {
    const trimmed = digits.slice(0, 15);
    const p1 = trimmed.slice(0, 4);
    const p2 = trimmed.slice(4, 10);
    const p3 = trimmed.slice(10, 15);
    return [p1, p2, p3].filter(Boolean).join(' ');
  }
  return digits.replace(/(.{4})/g, '$1 ').trim();
}

export function formatCardExpiryInput(raw: string): string {
  const digits = stripCardDigits(raw).slice(0, 4);
  if (digits.length === 0) return '';
  const normalized = Number(digits[0]) > 1 ? `0${digits}`.slice(0, 4) : digits;
  if (normalized.length <= 2) {
    return normalized;
  }
  return `${normalized.slice(0, 2)}/${normalized.slice(2, 4)}`;
}

export function isValidLuhn(rawNumber: string): boolean {
  const digits = stripCardDigits(rawNumber);
  if (digits.length < 13 || digits.length > 19) return false;
  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = Number(digits[i]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

export function validateCardDetails(
  input: CardFormInput,
  now: Date = new Date()
): CardValidationResult {
  const errors: Partial<Record<keyof CardFormInput, string>> = {};
  const holderName = String(input.holderName || '').trim();
  const digits = stripCardDigits(input.cardNumber);
  const brand = detectCardBrand(digits);
  const expiryClean = String(input.expiry || '').trim();
  const cvvDigits = stripCardDigits(input.cvv);
  const postalClean = String(input.postalCode || '').trim();

  if (holderName.length < 2) {
    errors.holderName = 'Enter the cardholder name as printed on the card.';
  }

  const expectedMinLen = brand === 'American Express' ? 15 : 13;
  if (digits.length < expectedMinLen || !isValidLuhn(digits)) {
    errors.cardNumber = 'Enter a valid Debit or Credit Card number.';
  }

  const expMatch = /^(\d{2})\s*\/\s*(\d{2})$/.exec(expiryClean);
  if (!expMatch) {
    errors.expiry = 'Use MM/YY format.';
  } else {
    const expMonth = Number(expMatch[1]);
    const expYear = 2000 + Number(expMatch[2]);
    const curYear = now.getFullYear();
    const curMonth = now.getMonth() + 1;
    if (expMonth < 1 || expMonth > 12) {
      errors.expiry = 'Enter a valid month (01–12).';
    } else if (expYear < curYear || (expYear === curYear && expMonth < curMonth)) {
      errors.expiry = 'This card expiry date has passed.';
    }
  }

  const requiredCvvLen = brand === 'American Express' ? 4 : 3;
  if (
    brand === 'American Express'
      ? cvvDigits.length !== 4
      : cvvDigits.length < requiredCvvLen || cvvDigits.length > 4
  ) {
    errors.cvv =
      brand === 'American Express'
        ? 'Enter the 4-digit security code.'
        : 'Enter the 3 or 4 digit CVV.';
  }

  if (postalClean && (postalClean.length < 3 || postalClean.length > 12)) {
    errors.postalCode = 'Enter a valid ZIP / postal code.';
  }

  const last4 = digits.slice(-4);
  const maskedLabel = last4 ? `${brand} •••• ${last4}` : brand;

  return {
    valid: Object.keys(errors).length === 0,
    brand,
    last4,
    maskedLabel,
    errors,
  };
}
