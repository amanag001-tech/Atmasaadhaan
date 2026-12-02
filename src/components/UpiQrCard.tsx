import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, ExternalLink, QrCode, Smartphone } from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/atmasaadhaanData';
import { buildGatewayPaymentUrls, formatInr } from '../utils/pricing';

interface UpiQrCardProps {
  amountInr: number;
  itemTitle?: string;
  referenceCode?: string;
  compact?: boolean;
}

export const UpiQrCard: React.FC<UpiQrCardProps> = ({
  amountInr,
  itemTitle = 'AtmaSaadhaan Offering',
  referenceCode = 'ATMA-PAY',
  compact = false,
}) => {
  const cleanInr = Math.max(1, Math.round(amountInr || 0));
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const urls = buildGatewayPaymentUrls({
    amountInr: cleanInr,
    amountUsd: Math.max(1, Math.round(cleanInr / 94)),
    itemTitle,
    referenceCode,
  });

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(urls.upiIntentUri, {
      width: compact ? 188 : 228,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#14111b',
        light: '#fffaf2',
      },
    })
      .then((dataUrl) => {
        if (active) setQrDataUrl(dataUrl);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [urls.upiIntentUri, compact]);

  const handleCopy = (field: string, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div
      data-testid="upi-qr-panel"
      className="rounded-2xl bg-surface-container-low border border-primary/30 p-5 flex flex-col sm:flex-row items-center gap-5"
    >
      {/* Generated Scannable UPI QR Code */}
      <div className="shrink-0 flex flex-col items-center gap-2">
        <div className="p-3 rounded-2xl bg-[#fffaf2] border-2 border-primary/40 shadow-xl">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt={`UPI QR code for ${formatInr(cleanInr)} to ${OFFICIAL_LINKS.upiId}`}
              className={compact ? 'w-40 h-40 block' : 'w-48 h-48 block'}
            />
          ) : (
            <div
              className={`${
                compact ? 'w-40 h-40' : 'w-48 h-48'
              } flex items-center justify-center text-surface`}
            >
              <QrCode className="w-12 h-12 opacity-60" />
            </div>
          )}
        </div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-primary tabular-nums">
          Scan &amp; Pay {formatInr(cleanInr)} (INR)
        </span>
      </div>

      {/* Details & Action Buttons */}
      <div className="flex-1 min-w-0 flex flex-col gap-3 w-full">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-secondary inline-flex items-center gap-1">
            <QrCode className="w-3.5 h-3.5 text-primary" />
            <span>Auto-Filled UPI QR · Indian Rupees (₹)</span>
          </span>
          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-on-surface mt-1 tabular-nums">
            {formatInr(cleanInr)} via GPay, PhonePe, Paytm or BHIM
          </h3>
          <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
            Scanning this QR code automatically pre-fills{' '}
            <strong className="text-primary tabular-nums">{formatInr(cleanInr)}</strong>{' '}
            in Indian Rupees to AtmaSaadhaan’s verified UPI handle.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2 text-xs">
          <div className="bg-surface-container rounded-xl px-3.5 py-2.5 border border-outline-variant/20 flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <span className="text-[10px] text-on-surface-variant block">UPI ID</span>
              <span className="font-mono font-bold text-primary break-all block">
                {OFFICIAL_LINKS.upiId}
              </span>
            </div>
            <button
              type="button"
              onClick={() => handleCopy('upiId', OFFICIAL_LINKS.upiId)}
              aria-label="Copy UPI ID"
              className="px-2.5 py-1.5 rounded-lg bg-surface-container-high text-[11px] font-semibold text-on-surface hover:text-primary inline-flex items-center gap-1 shrink-0"
            >
              {copiedField === 'upiId' ? (
                <Check className="w-3 h-3 text-tertiary" />
              ) : (
                <Copy className="w-3 h-3" />
              )}
              <span>{copiedField === 'upiId' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="bg-surface-container rounded-xl px-3.5 py-2.5 border border-outline-variant/20 flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <span className="text-[10px] text-on-surface-variant block">
                Locked Amount (INR)
              </span>
              <span className="font-mono font-bold text-secondary tabular-nums block">
                {formatInr(cleanInr)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => handleCopy('amount', String(cleanInr))}
              aria-label="Copy INR Amount"
              className="px-2.5 py-1.5 rounded-lg bg-surface-container-high text-[11px] font-semibold text-on-surface hover:text-primary inline-flex items-center gap-1 shrink-0"
            >
              {copiedField === 'amount' ? (
                <Check className="w-3 h-3 text-tertiary" />
              ) : (
                <Copy className="w-3 h-3" />
              )}
              <span>{copiedField === 'amount' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 pt-1">
          <a
            href={urls.upiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-w-[180px] py-2.5 px-4 rounded-full bg-primary-container text-on-primary text-xs font-bold uppercase tracking-wider hover:bg-secondary-container transition-colors inline-flex items-center justify-center gap-1.5"
          >
            <span>Open UPI Link ({formatInr(cleanInr)})</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href={urls.upiIntentUri}
            className="py-2.5 px-4 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-variant transition-colors inline-flex items-center justify-center gap-1.5 border border-outline-variant/25"
          >
            <Smartphone className="w-3.5 h-3.5 text-primary" />
            <span>Launch Mobile App</span>
          </a>
        </div>
      </div>
    </div>
  );
};
