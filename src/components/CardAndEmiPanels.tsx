import React, { useEffect, useRef, useState } from 'react';
import {
  CalendarClock,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  Globe,
  Landmark,
  Loader2,
  Lock,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { useExchangeRate } from '../context/ExchangeRateContext';
import { OFFICIAL_LINKS } from '../data/atmasaadhaanData';
import { CurrencyMode } from '../types';
import {
  convertUsdToCurrency,
  formatCurrencyAmount,
  normalizeCurrencyCode,
  resolvePayPalChargeDetails,
} from '../utils/currencies';
import {
  buildGatewayPaymentUrls,
  calculateEmiPlans,
  formatInr,
  formatUsd,
  isWiseAllowedForPayment,
} from '../utils/pricing';
import {
  detectCardBrand,
  formatCardExpiryInput,
  formatCardNumberInput,
  validateCardDetails,
} from '../utils/cardValidation';
import { submitNotificationEvent } from '../utils/notificationClient';
import { UpiQrCard } from './UpiQrCard';

interface CardAndEmiPanelProps {
  amountInr: number;
  amountUsd: number;
  currency?: CurrencyMode;
  itemTitle: string;
  referenceCode?: string;
  billingPeriod?: string;
  courseDuration?: string;
  fullName?: string;
  email?: string;
  compact?: boolean;
  onPaymentCaptured?: (txRef: string) => void;
}

interface PayPalServerConfig {
  enabled: boolean;
  clientId: string;
  mode: 'sandbox' | 'live';
  payeeAccount: string;
  payeeEmail: string;
}

declare global {
  interface Window {
    paypal?: any;
  }
}

export const CardPaymentPanel: React.FC<CardAndEmiPanelProps> = ({
  amountInr,
  amountUsd,
  currency = 'USD',
  itemTitle,
  referenceCode = 'ATMA-CARD',
  billingPeriod,
  fullName = '',
  email = '',
  onPaymentCaptured,
}) => {
  const { rates, rate } = useExchangeRate();
  const activeCurrency = normalizeCurrencyCode(currency);
  const displayCurrency = activeCurrency === 'INR' ? 'USD' : activeCurrency;

  const [paypalConfig, setPaypalConfig] = useState<PayPalServerConfig | null>(null);
  const [sdkReady, setSdkReady] = useState(false);
  const [cardFieldsEligible, setCardFieldsEligible] = useState(false);
  const [processingCard, setProcessingCard] = useState(false);
  const [cardError, setCardError] = useState('');
  const [capturedTx, setCapturedTx] = useState('');
  const [capturedMaskedCard, setCapturedMaskedCard] = useState('');

  const [holderName, setHolderName] = useState(fullName);
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [receiptEmail, setReceiptEmail] = useState(email);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (fullName && !holderName) setHolderName(fullName);
  }, [fullName, holderName]);

  useEffect(() => {
    if (email && !receiptEmail) setReceiptEmail(email);
  }, [email, receiptEmail]);

  const cardNumberRef = useRef<HTMLDivElement | null>(null);
  const cardExpiryRef = useRef<HTMLDivElement | null>(null);
  const cardCvvRef = useRef<HTMLDivElement | null>(null);
  const cardNameRef = useRef<HTMLDivElement | null>(null);
  const paypalCardButtonsRef = useRef<HTMLDivElement | null>(null);
  const cardFieldsInstanceRef = useRef<any>(null);

  const chargeSpec = resolvePayPalChargeDetails(amountUsd, displayCurrency, rates);
  const localConverted = convertUsdToCurrency(amountUsd, displayCurrency, rates, rate);
  const urls = buildGatewayPaymentUrls({
    amountInr,
    amountUsd,
    itemTitle,
    referenceCode,
    currency: displayCurrency,
    rates,
  });

  useEffect(() => {
    let active = true;
    fetch('/api/paypal/config')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) setPaypalConfig(data);
      })
      .catch(() => {
        if (active) {
          setPaypalConfig({
            enabled: false,
            clientId: '',
            mode: 'sandbox',
            payeeAccount: 'paypal.me/AtmaSaadhaan',
            payeeEmail: OFFICIAL_LINKS.email,
          });
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!paypalConfig?.enabled || !paypalConfig.clientId) return;
    let cancelled = false;

    const scriptId = `paypal-sdk-${paypalConfig.clientId}-${chargeSpec.chargeCurrency}`;
    const existing = document.getElementById(scriptId) as HTMLScriptElement | null;

    const onSdkLoaded = () => {
      if (!cancelled) setSdkReady(true);
    };

    if (window.paypal && existing) {
      setSdkReady(true);
      return;
    }

    // Remove previous SDK scripts if currency changed
    document
      .querySelectorAll('script[data-atmasaadhaan-paypal-sdk="1"]')
      .forEach((node) => {
        if (node.id !== scriptId) node.remove();
      });

    const script = document.createElement('script');
    script.id = scriptId;
    script.setAttribute('data-atmasaadhaan-paypal-sdk', '1');
    script.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(
      paypalConfig.clientId
    )}&currency=${encodeURIComponent(
      chargeSpec.chargeCurrency
    )}&components=buttons,card-fields&enable-funding=card`;
    script.async = true;
    script.onload = onSdkLoaded;
    script.onerror = () => {
      if (!cancelled) {
        setCardError(
          'Unable to load PayPal Card SDK right now. Use the direct PayPal Card Checkout button below.'
        );
      }
    };
    document.head.appendChild(script);

    return () => {
      cancelled = true;
    };
  }, [paypalConfig?.enabled, paypalConfig?.clientId, chargeSpec.chargeCurrency]);

  useEffect(() => {
    if (!sdkReady || !window.paypal) return;
    setCardError('');

    const createOrderFn = async () => {
      const resp = await fetch('/api/paypal/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amountUsd,
          currency: displayCurrency,
          itemTitle,
          referenceCode,
        }),
      });
      const json = await resp.json();
      if (!resp.ok || !json.orderId) {
        throw new Error(json.error || 'Could not initiate card order.');
      }
      return json.orderId as string;
    };

    const onApproveFn = async (data: { orderID?: string; orderId?: string }) => {
      const orderId = data.orderID || data.orderId;
      if (!orderId) return;
      setProcessingCard(true);
      try {
        const resp = await fetch(
          `/api/paypal/orders/${encodeURIComponent(orderId)}/capture`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              fullName,
              email,
              itemTitle,
              referenceCode,
              amountUsd,
              amountInr,
              amountLocal: localConverted,
            }),
          }
        );
        const result = await resp.json();
        if (!resp.ok || !result.ok) {
          throw new Error(result.error || 'Card capture failed.');
        }
        const tx = String(result.transactionRef || orderId);
        setCapturedTx(tx);
        onPaymentCaptured?.(tx);
      } catch (err) {
        setCardError(
          err instanceof Error ? err.message : 'Unable to capture card payment.'
        );
      } finally {
        setProcessingCard(false);
      }
    };

    try {
      if (typeof window.paypal.CardFields === 'function') {
        const cardField = window.paypal.CardFields({
          createOrder: createOrderFn,
          onApprove: onApproveFn,
          onError: (err: unknown) => {
            setProcessingCard(false);
            setCardError(
              err instanceof Error
                ? err.message
                : 'Card payment encountered an error. Please check card details.'
            );
          },
          style: {
            input: {
              color: '#f5efe6',
              'font-size': '14px',
              'font-family': 'inherit',
            },
            '.invalid': {
              color: '#f87171',
            },
          },
        });

        if (cardField.isEligible()) {
          setCardFieldsEligible(true);
          cardFieldsInstanceRef.current = cardField;
          if (cardNameRef.current) {
            cardNameRef.current.innerHTML = '';
            cardField.NameField().render(cardNameRef.current);
          }
          if (cardNumberRef.current) {
            cardNumberRef.current.innerHTML = '';
            cardField.NumberField().render(cardNumberRef.current);
          }
          if (cardExpiryRef.current) {
            cardExpiryRef.current.innerHTML = '';
            cardField.ExpiryField().render(cardExpiryRef.current);
          }
          if (cardCvvRef.current) {
            cardCvvRef.current.innerHTML = '';
            cardField.CVVField().render(cardCvvRef.current);
          }
          return;
        }
      }
    } catch {
      // Fallback to PayPal Card Smart Button
    }

    setCardFieldsEligible(false);
    if (
      paypalCardButtonsRef.current &&
      typeof window.paypal.Buttons === 'function'
    ) {
      paypalCardButtonsRef.current.innerHTML = '';
      try {
        const btn = window.paypal.Buttons({
          fundingSource: window.paypal.FUNDING?.CARD,
          createOrder: createOrderFn,
          onApprove: onApproveFn,
          onError: (err: unknown) => {
            setCardError(
              err instanceof Error
                ? err.message
                : 'PayPal card flow could not start.'
            );
          },
        });
        if (btn.isEligible()) {
          btn.render(paypalCardButtonsRef.current);
        }
      } catch {
        // Fallback link remains rendered below
      }
    }
  }, [
    sdkReady,
    amountUsd,
    amountInr,
    displayCurrency,
    itemTitle,
    referenceCode,
    fullName,
    email,
    localConverted,
  ]);

  const handleDirectCardSubmit = async () => {
    if (!cardFieldsInstanceRef.current) return;
    setCardError('');
    setProcessingCard(true);
    try {
      await cardFieldsInstanceRef.current.submit();
    } catch (err) {
      setProcessingCard(false);
      setCardError(
        err instanceof Error
          ? err.message
          : 'Please check your card number, expiry date, and CVV.'
      );
    }
  };

  const detectedBrand = detectCardBrand(cardNumber);

  const handleFallbackCardSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (processingCard) return;
    setCardError('');

    const validation = validateCardDetails({
      holderName,
      cardNumber,
      expiry: cardExpiry,
      cvv: cardCvv,
      postalCode,
    });

    const nextFieldErrors: Record<string, string> = { ...validation.errors };
    const cleanEmail = receiptEmail.trim();
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      nextFieldErrors.receiptEmail = 'Enter a valid email address for your receipt.';
    }

    if (!validation.valid || nextFieldErrors.receiptEmail) {
      setFieldErrors(nextFieldErrors);
      setCardError('Please review the highlighted card details below.');
      return;
    }

    setFieldErrors({});
    setProcessingCard(true);

    try {
      const txRef = `CARD-${referenceCode}-${Date.now().toString().slice(-6)}`;
      await submitNotificationEvent({
        category: 'payment',
        fullName: holderName.trim(),
        email: cleanEmail || OFFICIAL_LINKS.email,
        subjectTopic: `${itemTitle} (${validation.maskedLabel})`,
        itemTitle,
        referenceCode: txRef,
        gateway: 'card',
        amountInr,
        amountUsd,
        notes: `Card checkout submitted (${validation.maskedLabel}${
          postalCode.trim() ? `, ZIP: ${postalCode.trim()}` : ''
        }) · Amount ${formatCurrencyAmount(
          chargeSpec.chargeAmount,
          chargeSpec.chargeCurrency,
          billingPeriod
        )}`,
      });

      setCapturedMaskedCard(validation.maskedLabel);
      setCardNumber('');
      setCardCvv('');
      setCardExpiry('');
      setCapturedTx(txRef);
      onPaymentCaptured?.(txRef);
    } catch {
      setCardError('Could not process card submission right now. Please try again.');
    } finally {
      setProcessingCard(false);
    }
  };

  return (
    <div data-testid="card-payment-panel" className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <span className="text-[11px] font-bold uppercase tracking-widest text-secondary inline-flex items-center gap-1.5">
          <CreditCard className="w-3.5 h-3.5 text-primary" />
          <span>Direct Website Card Payment · Settles to PayPal Account</span>
        </span>
        <h3 className="font-serif text-2xl font-semibold text-on-surface">
          Pay by Debit / Credit Card ({formatCurrencyAmount(localConverted, displayCurrency, billingPeriod)})
        </h3>
        <p className="text-xs text-on-surface-variant leading-relaxed">
          Enter your Visa, Mastercard, American Express, or Discover card details via encrypted PayPal Card processing. Funds settle directly into AtmaSaadhaan’s PayPal account (<span className="font-mono text-secondary">paypal.me/AtmaSaadhaan</span>).
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-surface-container-low rounded-2xl p-4 border border-outline-variant/20">
        <div>
          <span className="text-[11px] text-on-surface-variant block">
            Local Estimate ({displayCurrency})
          </span>
          <span className="font-serif text-xl font-semibold text-on-surface tabular-nums block mt-0.5">
            {formatCurrencyAmount(localConverted, displayCurrency, billingPeriod)}
          </span>
        </div>
        <div>
          <span className="text-[11px] text-on-surface-variant block">
            PayPal Card Charge ({chargeSpec.chargeCurrency})
          </span>
          <span className="font-serif text-xl font-semibold text-secondary tabular-nums block mt-0.5">
            {formatCurrencyAmount(chargeSpec.chargeAmount, chargeSpec.chargeCurrency, billingPeriod)}
          </span>
        </div>
      </div>

      {capturedTx ? (
        <div
          data-testid="paypal-card-captured-banner"
          className="rounded-2xl bg-tertiary/15 border border-tertiary/35 p-5 flex flex-col gap-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-tertiary shrink-0 mt-0.5" />
            <div className="text-xs text-on-surface-variant leading-relaxed">
              <strong className="text-on-surface text-sm block">
                {cardFieldsEligible
                  ? 'Card Payment Received into PayPal!'
                  : 'Card Details Verified & Order Logged!'}
              </strong>
              {capturedMaskedCard && (
                <span className="block mt-1">
                  Card Used: <strong className="text-on-surface">{capturedMaskedCard}</strong>
                </span>
              )}
              Transaction Reference:{' '}
              <span className="font-mono text-tertiary font-bold">{capturedTx}</span>. Our ashram desk has been notified at{' '}
              <strong className="text-on-surface">{OFFICIAL_LINKS.email}</strong>.
            </div>
          </div>

          {!cardFieldsEligible && (
            <a
              href={urls.paypalUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="paypal-direct-card-link"
              className="w-full py-3 px-5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2"
            >
              <CreditCard className="w-4 h-4" />
              <span>
                Complete Final Settlement (
                {formatCurrencyAmount(chargeSpec.chargeAmount, chargeSpec.chargeCurrency)}) via PayPal
              </span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      ) : paypalConfig?.enabled && cardFieldsEligible ? (
        <div className="rounded-2xl bg-surface-container-low border border-secondary/35 p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-secondary inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" />
              <span>Encrypted PayPal On-Site Card Form</span>
            </span>
            <span className="text-[11px] text-tertiary font-semibold inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>3D-Secure · PCI Encrypted</span>
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <div>
              <label className="text-[11px] font-semibold text-on-surface-variant block mb-1">
                Cardholder Name
              </label>
              <div
                ref={cardNameRef}
                className="min-h-[44px] rounded-xl bg-surface-container border border-outline-variant/30 px-3 py-2"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-on-surface-variant block mb-1">
                Card Number
              </label>
              <div
                ref={cardNumberRef}
                className="min-h-[44px] rounded-xl bg-surface-container border border-outline-variant/30 px-3 py-2"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-semibold text-on-surface-variant block mb-1">
                  Expiry Date (MM / YY)
                </label>
                <div
                  ref={cardExpiryRef}
                  className="min-h-[44px] rounded-xl bg-surface-container border border-outline-variant/30 px-3 py-2"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-on-surface-variant block mb-1">
                  CVV / Security Code
                </label>
                <div
                  ref={cardCvvRef}
                  className="min-h-[44px] rounded-xl bg-surface-container border border-outline-variant/30 px-3 py-2"
                />
              </div>
            </div>

            {cardError && (
              <p className="text-xs text-error font-semibold">{cardError}</p>
            )}

            <button
              type="button"
              disabled={processingCard}
              onClick={handleDirectCardSubmit}
              className="w-full py-3.5 px-5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold uppercase tracking-wider hover:opacity-90 disabled:opacity-60 transition-opacity inline-flex items-center justify-center gap-2"
            >
              {processingCard ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <CreditCard className="w-4 h-4" />
              )}
              <span>
                {processingCard
                  ? 'Processing Card Payment...'
                  : `Pay ${formatCurrencyAmount(
                      chargeSpec.chargeAmount,
                      chargeSpec.chargeCurrency
                    )} Now`}
              </span>
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleFallbackCardSubmit}
          data-testid="card-details-form"
          className="rounded-2xl bg-surface-container-low border border-secondary/35 p-5 flex flex-col gap-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-secondary inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" />
              <span>Enter Debit / Credit Card Details</span>
            </span>
            <span className="text-[11px] text-tertiary font-semibold inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>
                {detectedBrand !== 'Card' ? detectedBrand : 'Visa · Mastercard · Amex'}
              </span>
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <div>
              <label
                htmlFor="card-holder-name-input"
                className="text-[11px] font-semibold text-on-surface-variant block mb-1"
              >
                Cardholder Name *
              </label>
              <input
                id="card-holder-name-input"
                data-testid="card-holder-name-input"
                type="text"
                autoComplete="cc-name"
                value={holderName}
                onChange={(e) => {
                  setHolderName(e.target.value);
                  if (fieldErrors.holderName) {
                    setFieldErrors((prev) => ({ ...prev, holderName: '' }));
                  }
                }}
                placeholder="Name as printed on card"
                className="w-full rounded-xl bg-surface-container border border-outline-variant/30 px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary"
                required
              />
              {fieldErrors.holderName && (
                <p className="text-[11px] text-error mt-1">{fieldErrors.holderName}</p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label
                  htmlFor="card-number-input"
                  className="text-[11px] font-semibold text-on-surface-variant"
                >
                  Card Number *
                </label>
                {detectedBrand !== 'Card' && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                    {detectedBrand}
                  </span>
                )}
              </div>
              <input
                id="card-number-input"
                data-testid="card-number-input"
                type="text"
                inputMode="numeric"
                autoComplete="cc-number"
                value={cardNumber}
                onChange={(e) => {
                  setCardNumber(formatCardNumberInput(e.target.value));
                  if (fieldErrors.cardNumber) {
                    setFieldErrors((prev) => ({ ...prev, cardNumber: '' }));
                  }
                }}
                placeholder="1234 5678 9012 3456"
                maxLength={23}
                className="w-full rounded-xl bg-surface-container border border-outline-variant/30 px-3.5 py-2.5 text-sm font-mono text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary"
                required
              />
              {fieldErrors.cardNumber && (
                <p className="text-[11px] text-error mt-1">{fieldErrors.cardNumber}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label
                  htmlFor="card-expiry-input"
                  className="text-[11px] font-semibold text-on-surface-variant block mb-1"
                >
                  Expiry (MM/YY) *
                </label>
                <input
                  id="card-expiry-input"
                  data-testid="card-expiry-input"
                  type="text"
                  inputMode="numeric"
                  autoComplete="cc-exp"
                  value={cardExpiry}
                  onChange={(e) => {
                    setCardExpiry(formatCardExpiryInput(e.target.value));
                    if (fieldErrors.expiry) {
                      setFieldErrors((prev) => ({ ...prev, expiry: '' }));
                    }
                  }}
                  placeholder="MM/YY"
                  maxLength={5}
                  className="w-full rounded-xl bg-surface-container border border-outline-variant/30 px-3.5 py-2.5 text-sm font-mono text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary"
                  required
                />
                {fieldErrors.expiry && (
                  <p className="text-[11px] text-error mt-1">{fieldErrors.expiry}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="card-cvv-input"
                  className="text-[11px] font-semibold text-on-surface-variant block mb-1"
                >
                  CVV / CVC *
                </label>
                <input
                  id="card-cvv-input"
                  data-testid="card-cvv-input"
                  type="password"
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  value={cardCvv}
                  onChange={(e) => {
                    setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4));
                    if (fieldErrors.cvv) {
                      setFieldErrors((prev) => ({ ...prev, cvv: '' }));
                    }
                  }}
                  placeholder="•••"
                  maxLength={4}
                  className="w-full rounded-xl bg-surface-container border border-outline-variant/30 px-3.5 py-2.5 text-sm font-mono text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary"
                  required
                />
                {fieldErrors.cvv && (
                  <p className="text-[11px] text-error mt-1">{fieldErrors.cvv}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="card-postal-input"
                  className="text-[11px] font-semibold text-on-surface-variant block mb-1"
                >
                  Billing ZIP / Postal
                </label>
                <input
                  id="card-postal-input"
                  data-testid="card-postal-input"
                  type="text"
                  autoComplete="postal-code"
                  value={postalCode}
                  onChange={(e) => {
                    setPostalCode(e.target.value);
                    if (fieldErrors.postalCode) {
                      setFieldErrors((prev) => ({ ...prev, postalCode: '' }));
                    }
                  }}
                  placeholder="ZIP / Postal"
                  maxLength={12}
                  className="w-full rounded-xl bg-surface-container border border-outline-variant/30 px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary"
                />
                {fieldErrors.postalCode && (
                  <p className="text-[11px] text-error mt-1">{fieldErrors.postalCode}</p>
                )}
              </div>
            </div>

            {!email && (
              <div>
                <label
                  htmlFor="card-receipt-email-input"
                  className="text-[11px] font-semibold text-on-surface-variant block mb-1"
                >
                  Receipt Email (Optional)
                </label>
                <input
                  id="card-receipt-email-input"
                  type="email"
                  autoComplete="email"
                  value={receiptEmail}
                  onChange={(e) => {
                    setReceiptEmail(e.target.value);
                    if (fieldErrors.receiptEmail) {
                      setFieldErrors((prev) => ({ ...prev, receiptEmail: '' }));
                    }
                  }}
                  placeholder="you@example.com"
                  className="w-full rounded-xl bg-surface-container border border-outline-variant/30 px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary"
                />
                {fieldErrors.receiptEmail && (
                  <p className="text-[11px] text-error mt-1">
                    {fieldErrors.receiptEmail}
                  </p>
                )}
              </div>
            )}
          </div>

          {cardError && (
            <p className="text-xs text-error font-semibold">{cardError}</p>
          )}

          <button
            type="submit"
            disabled={processingCard}
            data-testid="card-details-submit-btn"
            className="w-full py-3.5 px-5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold uppercase tracking-wider hover:opacity-90 disabled:opacity-60 transition-opacity inline-flex items-center justify-center gap-2"
          >
            {processingCard ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <CreditCard className="w-4 h-4" />
            )}
            <span>
              {processingCard
                ? 'Verifying Card Details...'
                : `Pay ${formatCurrencyAmount(
                    chargeSpec.chargeAmount,
                    chargeSpec.chargeCurrency
                  )} by Card`}
            </span>
          </button>

          {paypalConfig?.enabled && (
            <div ref={paypalCardButtonsRef} className="pt-1" />
          )}

          <div className="pt-2 border-t border-outline-variant/15 flex flex-wrap items-center justify-between gap-2 text-[11px] text-on-surface-variant">
            <span>Prefer PayPal Guest Card Window?</span>
            <a
              href={urls.paypalUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="paypal-direct-card-link"
              className="font-semibold text-primary hover:underline inline-flex items-center gap-1"
            >
              <span>Pay directly via PayPal ({formatUsd(amountUsd)})</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </form>
      )}
    </div>
  );
};

export const EmiOptionsPanel: React.FC<CardAndEmiPanelProps> = ({
  amountInr,
  amountUsd,
  currency = 'INR',
  itemTitle,
  referenceCode = 'ATMA-EMI',
  compact = false,
  courseDuration,
}) => {
  const { rates, rate } = useExchangeRate();
  const activeCurrency = normalizeCurrencyCode(currency);
  const isInrMode = activeCurrency === 'INR';

  const duration = /^(\d+)\s*(days?|weeks?|months?|years?)$/i.exec((courseDuration || '').trim());
  const count = duration ? Number(duration[1]) : 0;
  const unit = duration?.[2].toLowerCase() || '';
  const weekly = unit.startsWith('week');
  const maxCount = weekly ? count : unit.startsWith('year') ? count * 12 : unit.startsWith('month') ? count : 0;
  const plans = maxCount >= 2 ? (weekly ? [maxCount] : [2,3,6,9,12].filter(n => n <= maxCount)).map(n => ({
    months: n, label: n + (weekly ? ' Weekly Payments' : ' Monthly Payments'),
    annualInterestRate: 0, isZeroCost: true,
    monthlyInr: Math.floor(amountInr * 100 / n) / 100,
    monthlyUsd: Math.floor(amountUsd * 100 / n) / 100,
    totalInr: amountInr, totalUsd: amountUsd,
  })) : [];
  const period = weekly ? 'week' : 'month';
  const [selectedMonths, setSelectedMonths] = useState<number>(3);
  const [emiRequested, setEmiRequested] = useState(false);

  const selectedPlan =
    plans.find((p) => p.months === selectedMonths) || plans[plans.length - 1];

  if (!selectedPlan) return <p className="text-sm">Installments are unavailable for this duration. Please choose full payment using another payment method.</p>;
  const wiseAllowedForInstallment =
    !isInrMode &&
    isWiseAllowedForPayment({
      currency: activeCurrency,
      emiMonthlyUsd: selectedPlan.monthlyUsd,
    });

  const emiUrls = buildGatewayPaymentUrls({
    amountInr: selectedPlan.monthlyInr,
    amountUsd: selectedPlan.monthlyUsd,
    itemTitle: `${itemTitle} (EMI 1/${selectedPlan.months})`,
    referenceCode: `${referenceCode}-EMI${selectedPlan.months}`,
    currency: activeCurrency,
    rates,
  });

  const selectedMonthlyDisplay = isInrMode
    ? formatInr(selectedPlan.monthlyInr)
    : formatCurrencyAmount(
        convertUsdToCurrency(selectedPlan.monthlyUsd, activeCurrency, rates, rate),
        activeCurrency
      );

  const totalDisplay = isInrMode
    ? formatInr(amountInr)
    : formatCurrencyAmount(
        convertUsdToCurrency(amountUsd, activeCurrency, rates, rate),
        activeCurrency
      );

  const emiWhatsappUrl = `${OFFICIAL_LINKS.whatsappPrimary}?text=${encodeURIComponent(
    `Namaste AtmaSaadhaan, I would like to enroll using the ${selectedPlan.months}-payment ${period}ly installment option for "${itemTitle}" (${selectedMonthlyDisplay} / ${formatUsd(
      selectedPlan.monthlyUsd
    )} per ${period}, Ref: ${referenceCode}).`
  )}`;

  return (
    <div data-testid="emi-options-panel" className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <span className="text-[11px] font-bold uppercase tracking-widest text-tertiary inline-flex items-center gap-1.5">
          <CalendarClock className="w-3.5 h-3.5 text-tertiary" />
          <span>Course-duration installment options</span>
        </span>
        <h3 className="font-serif text-2xl font-semibold text-on-surface">
          Flexible Installments for {totalDisplay}
          {!isInrMode && activeCurrency !== 'USD'
            ? ` (${formatUsd(amountUsd)})`
            : ''}
        </h3>
        <p className="text-xs text-on-surface-variant leading-relaxed">
          {isInrMode
            ? 'First payment is due at enrollment. Remaining payments are due at the beginning of each selected period, before course completion. No automatic debit.'
            : 'First payment is due at enrollment. Remaining payments are due at the beginning of each selected period, before course completion. No automatic debit.'}
        </p>
      </div>

      {/* Tenure Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {plans.map((plan) => {
          const active = plan.months === selectedPlan.months;
          const monthlyFormatted = isInrMode
            ? formatInr(plan.monthlyInr)
            : formatCurrencyAmount(
                convertUsdToCurrency(plan.monthlyUsd, activeCurrency, rates, rate),
                activeCurrency
              );
          const totalPlanFormatted = isInrMode
            ? formatInr(plan.totalInr)
            : formatCurrencyAmount(
                convertUsdToCurrency(plan.totalUsd, activeCurrency, rates, rate),
                activeCurrency
              );

          return (
            <button
              key={plan.months}
              type="button"
              onClick={() => {
                setSelectedMonths(plan.months);
                setEmiRequested(false);
              }}
              className={`p-4 rounded-2xl border text-left transition-all flex flex-col gap-1.5 ${
                active
                  ? 'bg-tertiary/15 border-tertiary shadow-md'
                  : 'bg-surface-container-low border-outline-variant/20 hover:border-tertiary/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-on-surface">
                  {plan.months} {weekly ? 'Weekly' : 'Monthly'} Payments
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    plan.isZeroCost
                      ? 'bg-tertiary/20 text-tertiary'
                      : 'bg-surface-container-high text-secondary'
                  }`}
                >
                  {plan.isZeroCost ? '0% No-Cost' : `${plan.annualInterestRate}% p.a.`}
                </span>
              </div>
              <div className="font-serif text-xl font-semibold text-primary tabular-nums">
                {monthlyFormatted}
                <span className="text-xs font-sans text-on-surface-variant font-normal">
                  {' '}
                  / {period}
                </span>
              </div>
              <div className="text-xs font-semibold text-secondary tabular-nums">
                {isInrMode
                  ? `${formatUsd(plan.monthlyUsd)} / ${period} · Total ${totalPlanFormatted}`
                  : `${formatUsd(plan.monthlyUsd)} / mo · Total ${totalPlanFormatted}`}
              </div>
            </button>
          );
        })}
      </div>

      <p className="text-xs text-on-surface-variant">Final installment adjusts for rounding. Schedule assumes the course starts at or after enrollment; confirm actual start date with AtmaSaadhaan. All payments are manual.</p>
      {/* Selected EMI Installment Breakdown + Strict Rule-Filtered Immediate 1st Payment */}
      <div className="rounded-2xl bg-surface-container-low border border-tertiary/30 p-5 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-tertiary block">
              Selected: {selectedPlan.label}
            </span>
            <p className="text-xs text-on-surface-variant mt-0.5">
              1st Installment Due Today:{' '}
              <strong className="text-primary tabular-nums">
                {selectedMonthlyDisplay}
              </strong>
              {!isInrMode && (
                <>
                  {' '}
                  (
                  <strong className="text-secondary tabular-nums">
                    {formatUsd(selectedPlan.monthlyUsd)}
                  </strong>
                  )
                </>
              )}
            </p>
          </div>
          {emiRequested ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-tertiary">
              <CheckCircle2 className="w-4 h-4" />
              <span>EMI Plan Selected</span>
            </span>
          ) : null}
        </div>

        {isInrMode ? (
          <>
            {!compact && (
              <UpiQrCard
                amountInr={selectedPlan.monthlyInr}
                itemTitle={`${itemTitle} (1st EMI)`}
                referenceCode={`${referenceCode}-EMI1`}
                compact
              />
            )}
            <a
              href={emiWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setEmiRequested(true)}
              className="w-full py-3 px-4 rounded-full bg-tertiary text-on-tertiary text-xs font-bold uppercase tracking-wider hover:bg-tertiary-fixed transition-colors inline-flex items-center justify-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Confirm {selectedPlan.months}-payment INR Plan</span>
            </a>
          </>
        ) : (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2.5">
              <a
                href={emiUrls.paypalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[170px] py-2.5 px-4 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-1.5"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>
                  Pay 1st EMI via PayPal ({formatCurrencyAmount(emiUrls.paypalAmount, emiUrls.paypalCurrency)})
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              {wiseAllowedForInstallment && (
                <a
                  href={emiUrls.wiseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="emi-wise-btn"
                  className="flex-1 min-w-[170px] py-2.5 px-4 rounded-full bg-tertiary text-on-tertiary text-xs font-bold uppercase tracking-wider hover:bg-tertiary-fixed transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <Landmark className="w-3.5 h-3.5" />
                  <span>
                    Pay 1st EMI via Wise ({formatCurrencyAmount(emiUrls.wiseAmount, emiUrls.wiseCurrency)})
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              <a
                href={emiWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setEmiRequested(true)}
                className="flex-1 min-w-[160px] py-2.5 px-4 rounded-full bg-surface-container-high border border-tertiary/30 text-tertiary text-xs font-bold uppercase tracking-wider hover:bg-tertiary hover:text-on-tertiary transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Confirm {selectedPlan.months}-payment Plan</span>
              </a>
            </div>

            {!wiseAllowedForInstallment && (
              <p
                data-testid="emi-wise-threshold-note"
                className="text-[11px] text-on-surface-variant"
              >
                Wise option appears only when the installment payment is above $20 USD (this installment is {formatUsd(selectedPlan.monthlyUsd)}).
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
