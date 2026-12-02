import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Loader2,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  SadhakFormQuestion,
  SadhakFormSchema,
  SadhakUploadedFile,
} from '../types';
import {
  getGmailAuthState,
  GmailAuthState,
  signInWithGoogleWorkspace,
  subscribeGmailAuth,
} from '../utils/gmailAuth';
import {
  extractGoogleFormId,
  formatFileSizeLabel,
  parseGoogleFormToSadhakSchema,
  RawGoogleFormApiResponse,
  SADHAK_GOOGLE_FORM_ID,
  SadhakFormAnswers,
  validateUploadedFileCandidate,
} from '../utils/sadhakForm';

interface SadhakRegistrationSectionProps {
  courseTitle: string;
  tierLabel: string;
  schema: SadhakFormSchema;
  isCustomSynced: boolean;
  answers: SadhakFormAnswers;
  uploadedFiles: SadhakUploadedFile[];
  onSchemaChange: (next: SadhakFormSchema, isCustomSynced: boolean) => void;
  onAnswerChange: (questionId: string, value: string | string[]) => void;
  onAddUploadedFile: (file: SadhakUploadedFile) => void;
  onRemoveUploadedFile: (fileId: string) => void;
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const res = String(reader.result || '');
      const base64 = res.includes(',') ? res.split(',')[1] || '' : res;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('Failed to read selected file.'));
    reader.readAsDataURL(file);
  });
}

export const SadhakRegistrationSection: React.FC<
  SadhakRegistrationSectionProps
> = ({
  courseTitle,
  tierLabel,
  schema,
  isCustomSynced,
  answers,
  uploadedFiles,
  onSchemaChange,
  onAnswerChange,
  onAddUploadedFile,
  onRemoveUploadedFile,
}) => {
  const [ownerPanelOpen, setOwnerPanelOpen] = useState(false);
  const [authState, setAuthState] = useState<GmailAuthState>(() =>
    getGmailAuthState()
  );
  const [formUrlInput, setFormUrlInput] = useState(schema.formId || SADHAK_GOOGLE_FORM_ID);
  const [syncBusy, setSyncBusy] = useState(false);
  const [syncStatus, setSyncStatus] = useState('');
  const [syncError, setSyncError] = useState('');
  const [uploadingSlotId, setUploadingSlotId] = useState<string | null>(null);
  const [uploadErrors, setUploadErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    return subscribeGmailAuth(setAuthState);
  }, []);

  const sections = useMemo(() => {
    const grouped: Array<{ title: string; questions: SadhakFormQuestion[] }> =
      [];
    for (const q of schema.questions) {
      const secTitle = q.sectionTitle || 'Sadhak Details';
      const last = grouped[grouped.length - 1];
      if (last && last.title === secTitle) {
        last.questions.push(q);
      } else {
        grouped.push({ title: secTitle, questions: [q] });
      }
    }
    return grouped;
  }, [schema.questions]);

  const syncGoogleFormWithToken = async (
    accessToken: string,
    userEmail?: string | null
  ) => {
    const targetFormId = extractGoogleFormId(formUrlInput);
    setSyncBusy(true);
    setSyncError('');
    setSyncStatus('');

    try {
      const resp = await fetch(
        `https://forms.googleapis.com/v1/forms/${encodeURIComponent(
          targetFormId.trim()
        )}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      const rawText = await resp.text();
      if (!resp.ok) {
        let msg = `Google Forms returned ${resp.status}`;
        try {
          const parsedErr = JSON.parse(rawText) as {
            error?: { message?: string };
          };
          if (parsedErr?.error?.message) msg = parsedErr.error.message;
        } catch {
          // keep default message
        }
        throw new Error(msg);
      }

      const rawForm = JSON.parse(rawText) as RawGoogleFormApiResponse;
      const parsedSchema = parseGoogleFormToSadhakSchema(rawForm, {
        formId: targetFormId,
        syncedByEmail: userEmail || undefined,
        dedupeCoreIdentity: true,
      });

      const saveResp = await fetch('/api/sadhak-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ schema: parsedSchema }),
      });

      if (!saveResp.ok) {
        throw new Error('Could not save synced Sadhak form on server.');
      }

      const saveData = (await saveResp.json()) as {
        schema: SadhakFormSchema;
      };
      onSchemaChange(saveData.schema, true);
      setSyncStatus(
        `Synced "${saveData.schema.title}" (${saveData.schema.questions.length} items) from Google Forms.`
      );
    } catch (err) {
      setSyncError(
        err instanceof Error
          ? err.message
          : 'Unable to sync Sadhak Registration Google Form right now.'
      );
    } finally {
      setSyncBusy(false);
    }
  };

  const handleGoogleSignInAndSync = async () => {
    setSyncBusy(true);
    setSyncError('');
    setSyncStatus('');
    try {
      const nextAuth = await signInWithGoogleWorkspace();
      if (!nextAuth.accessToken) {
        setSyncError(
          'Google sign-in completed, but access permission for Google Forms was not granted.'
        );
        setSyncBusy(false);
        return;
      }
      await syncGoogleFormWithToken(nextAuth.accessToken, nextAuth.userEmail);
    } catch (err) {
      setSyncBusy(false);
      setSyncError(
        err instanceof Error
          ? err.message
          : 'Google sign-in was cancelled or blocked.'
      );
    }
  };

  const handleResetDefaultSchema = async () => {
    setSyncBusy(true);
    setSyncError('');
    setSyncStatus('');
    try {
      const resp = await fetch('/api/sadhak-form', { method: 'DELETE' });
      if (resp.ok) {
        const data = (await resp.json()) as { schema: SadhakFormSchema };
        onSchemaChange(data.schema, false);
        setSyncStatus('Restored built-in Sadhak Registration form.');
      }
    } catch {
      setSyncError('Could not reset Sadhak schema.');
    } finally {
      setSyncBusy(false);
    }
  };

  const handleFileSelected = async (
    question: SadhakFormQuestion,
    fileList: FileList | null
  ) => {
    if (!fileList || fileList.length === 0) return;

    const existingForSlot = uploadedFiles.filter(
      (f) => f.slotKey === question.id
    );
    const maxFiles = question.maxFiles || 2;
    const remainingSlots = Math.max(0, maxFiles - existingForSlot.length);
    if (remainingSlots === 0 && maxFiles > 1) {
      setUploadErrors((prev) => ({
        ...prev,
        [question.id]: `Maximum ${maxFiles} file(s) allowed for this slot. Remove an existing file to replace it.`,
      }));
      return;
    }

    const filesToProcess =
      maxFiles === 1
        ? [fileList[0]]
        : Array.from(fileList).slice(0, remainingSlots);

    setUploadErrors((prev) => {
      const next = { ...prev };
      delete next[question.id];
      return next;
    });
    setUploadingSlotId(question.id);

    try {
      for (const file of filesToProcess) {
        const validationError = validateUploadedFileCandidate(
          file.type,
          file.size,
          question.acceptTypes
        );
        if (validationError) {
          setUploadErrors((prev) => ({
            ...prev,
            [question.id]: validationError,
          }));
          continue;
        }

        const base64 = await readFileAsBase64(file);
        const resp = await fetch('/api/sadhak-uploads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            slotKey: question.id,
            slotLabel: question.title,
            fileName: file.name,
            mimeType: file.type,
            dataBase64: base64,
          }),
        });

        const payload = (await resp.json().catch(() => ({}))) as {
          ok?: boolean;
          file?: SadhakUploadedFile;
          error?: string;
        };

        if (!resp.ok || !payload.file) {
          setUploadErrors((prev) => ({
            ...prev,
            [question.id]:
              payload.error || 'Could not upload file. Please try again.',
          }));
          continue;
        }

        if (maxFiles === 1 && existingForSlot.length > 0) {
          existingForSlot.forEach((oldFile) => onRemoveUploadedFile(oldFile.id));
        }
        onAddUploadedFile(payload.file);
      }
    } catch {
      setUploadErrors((prev) => ({
        ...prev,
        [question.id]: 'Network error while uploading file. Please retry.',
      }));
    } finally {
      setUploadingSlotId(null);
    }
  };

  const toggleCheckboxOption = (qId: string, optionLabel: string) => {
    const prevList = Array.isArray(answers[qId]) ? (answers[qId] as string[]) : [];
    const nextList = prevList.includes(optionLabel)
      ? prevList.filter((item) => item !== optionLabel)
      : [...prevList, optionLabel];
    onAnswerChange(qId, nextList);
  };

  return (
    <div
      data-testid="sadhak-ttc-form-sections"
      className="flex flex-col gap-5 pt-3 border-t border-outline-variant/20"
    >
      {/* Sadhak Form Header Banner + Collapsible Owner Google Form Sync */}
      <div className="rounded-2xl bg-surface-container-low border border-primary/25 p-4 flex flex-col gap-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-widest text-primary">
                {schema.title} · All 11 TTC Courses
              </span>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-tertiary/15 text-tertiary border border-tertiary/25">
                {courseTitle} · {tierLabel}
              </span>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              {schema.description}
            </p>
          </div>

          <button
            type="button"
            data-testid="toggle-google-form-sync-btn"
            onClick={() => setOwnerPanelOpen((open) => !open)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container border border-outline-variant/25 text-[11px] font-semibold text-on-surface-variant hover:text-primary hover:border-primary/40 transition-colors shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>
              {isCustomSynced
                ? 'Google Form Synced (Owner)'
                : 'Owner: Sync Google Form'}
            </span>
          </button>
        </div>

        {ownerPanelOpen && (
          <div
            data-testid="google-form-sync-panel"
            className="mt-1 pt-3 border-t border-outline-variant/20 flex flex-col gap-3"
          >
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-on-surface">
                Owner Sync — Import Exact Questions from Sadhak Registration Google Form
              </span>
              <p className="text-[11px] text-on-surface-variant leading-relaxed">
                Forms containing Google Drive file uploads require Google sign-in to read via the Google Forms API. Sign in as the form owner (<span className="font-mono text-secondary">atmasaadhaan@gmail.com</span>) to pull exact sections, questions, and upload slots into this website form for every TTC student.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={formUrlInput}
                onChange={(e) => setFormUrlInput(e.target.value)}
                aria-label="Google Form ID or URL"
                placeholder="Google Form ID or edit/viewform URL"
                className="flex-1 px-3 py-2 rounded-lg bg-surface-container border border-outline-variant/25 text-xs font-mono text-on-surface focus:outline-none focus:border-primary"
              />

              {authState.hasActiveToken && authState.accessToken ? (
                <button
                  type="button"
                  disabled={syncBusy}
                  onClick={() =>
                    syncGoogleFormWithToken(
                      authState.accessToken!,
                      authState.userEmail
                    )
                  }
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors disabled:opacity-60"
                >
                  {syncBusy ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <RefreshCw className="w-3.5 h-3.5" />
                  )}
                  <span>Sync Now</span>
                </button>
              ) : (
                <button
                  type="button"
                  data-testid="google-forms-signin-btn"
                  disabled={syncBusy}
                  onClick={handleGoogleSignInAndSync}
                  className="inline-flex items-center justify-center gap-2.5 px-4 py-2 rounded-lg bg-white text-[#1f1f1f] border border-[#747775] text-xs font-medium hover:bg-[#f8f9fa] transition-colors shadow-sm disabled:opacity-60"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 48 48"
                    aria-hidden="true"
                  >
                    <path
                      fill="#EA4335"
                      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                    />
                    <path
                      fill="#4285F4"
                      d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                    />
                    <path
                      fill="#34A853"
                      d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                    />
                  </svg>
                  <span>
                    {syncBusy ? 'Syncing...' : 'Sign in with Google & Sync'}
                  </span>
                </button>
              )}

              {isCustomSynced && (
                <button
                  type="button"
                  disabled={syncBusy}
                  onClick={handleResetDefaultSchema}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-surface-container text-on-surface-variant border border-outline-variant/25 text-xs font-semibold hover:text-on-surface"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            {syncStatus && (
              <p className="text-[11px] font-semibold text-tertiary flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>{syncStatus}</span>
              </p>
            )}
            {syncError && (
              <p className="text-[11px] font-semibold text-error flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{syncError}</span>
              </p>
            )}
          </div>
        )}
      </div>

      {/* Render Every Section & Question of the Sadhak Registration Form */}
      {sections.map((section) => (
        <div
          key={section.title}
          className="rounded-2xl bg-surface-container-low border border-outline-variant/20 p-4 sm:p-5 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between gap-2 border-b border-outline-variant/15 pb-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
              {section.title}
            </span>
          </div>

          <div className="flex flex-col gap-4">
            {section.questions.map((q) => {
              const slotFiles = uploadedFiles.filter((f) => f.slotKey === q.id);
              const stringVal =
                typeof answers[q.id] === 'string'
                  ? (answers[q.id] as string)
                  : '';
              const arrayVal = Array.isArray(answers[q.id])
                ? (answers[q.id] as string[])
                : [];
              const acceptAttr =
                q.acceptTypes?.includes('PDF') ||
                q.acceptTypes?.includes('DOCUMENT') ||
                !q.acceptTypes
                  ? 'image/jpeg,image/png,image/webp,application/pdf'
                  : 'image/jpeg,image/png,image/webp';
              const isUploadingThis = uploadingSlotId === q.id;
              const slotError = uploadErrors[q.id];

              if (q.type === 'file_upload') {
                const maxFiles = q.maxFiles || 2;
                const acceptImagesOnly =
                  q.acceptTypes?.length === 1 && q.acceptTypes[0] === 'IMAGE';

                return (
                  <div
                    key={q.id}
                    data-testid={`sadhak-upload-card-${q.id}`}
                    className="rounded-xl bg-surface-container border border-outline-variant/25 p-4 flex flex-col gap-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-semibold text-on-surface flex items-center gap-1.5">
                          {acceptImagesOnly ? (
                            <ImageIcon className="w-3.5 h-3.5 text-primary shrink-0" />
                          ) : (
                            <FileText className="w-3.5 h-3.5 text-secondary shrink-0" />
                          )}
                          <span>
                            {q.title} {q.required ? '*' : ''}
                          </span>
                        </span>
                        {q.description && (
                          <span className="text-[11px] text-on-surface-variant leading-relaxed">
                            {q.description}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant shrink-0">
                        Max {maxFiles} file{maxFiles > 1 ? 's' : ''} ·{' '}
                        {q.maxFileSizeMb || 5} MB
                      </span>
                    </div>

                    <label
                      htmlFor={`file-input-${q.id}`}
                      className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 rounded-xl border border-dashed border-primary/40 bg-surface-container-low hover:border-primary hover:bg-primary/5 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-primary/15 text-primary flex items-center justify-center shrink-0">
                          {isUploadingThis ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Upload className="w-4 h-4" />
                          )}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs font-semibold text-on-surface">
                            {isUploadingThis
                              ? 'Uploading safely to AtmaSaadhaan...'
                              : slotFiles.length > 0 && maxFiles === 1
                              ? 'Replace uploaded image'
                              : acceptImagesOnly
                              ? 'Click to select image (JPG, PNG, WEBP)'
                              : 'Click to upload Image or PDF (JPG, PNG, WEBP, PDF)'}
                          </span>
                          <span className="text-[11px] text-on-surface-variant">
                            Direct upload attached to your Sadhak TTC application
                          </span>
                        </div>
                      </div>
                      <span className="px-3 py-1.5 rounded-lg bg-primary-container text-on-primary text-[11px] font-bold uppercase tracking-wider shrink-0">
                        Choose File
                      </span>
                      <input
                        id={`file-input-${q.id}`}
                        data-testid={`sadhak-file-input-${q.id}`}
                        type="file"
                        accept={acceptAttr}
                        multiple={maxFiles > 1}
                        disabled={isUploadingThis}
                        onChange={(e) => {
                          handleFileSelected(q, e.target.files);
                          e.target.value = '';
                        }}
                        className="sr-only"
                      />
                    </label>

                    {slotError && (
                      <p className="text-[11px] font-semibold text-error flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{slotError}</span>
                      </p>
                    )}

                    {slotFiles.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {slotFiles.map((file) => {
                          const isImg = file.mimeType.startsWith('image/');
                          return (
                            <div
                              key={file.id}
                              data-testid={`sadhak-uploaded-item-${file.id}`}
                              className="flex items-center gap-3 p-2.5 rounded-xl bg-surface-container-low border border-tertiary/30"
                            >
                              {isImg ? (
                                <img
                                  src={file.url}
                                  alt={`Uploaded Sadhak document preview: ${file.originalName}`}
                                  className="w-12 h-12 rounded-lg object-cover border border-outline-variant/25 shrink-0 bg-surface-container"
                                />
                              ) : (
                                <div className="w-12 h-12 rounded-lg bg-secondary/15 text-secondary flex items-center justify-center shrink-0">
                                  <FileText className="w-5 h-5" />
                                </div>
                              )}
                              <div className="flex-1 min-w-0">
                                <p className="text-xs font-semibold text-on-surface truncate">
                                  {file.originalName}
                                </p>
                                <p className="text-[10px] text-tertiary font-medium">
                                  Uploaded · {formatFileSizeLabel(file.sizeBytes)}
                                </p>
                                <div className="flex items-center gap-3 mt-1">
                                  <a
                                    href={file.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-[10px] font-semibold text-primary hover:underline"
                                  >
                                    <span>View</span>
                                    <ExternalLink className="w-2.5 h-2.5" />
                                  </a>
                                  <button
                                    type="button"
                                    onClick={() => onRemoveUploadedFile(file.id)}
                                    className="inline-flex items-center gap-1 text-[10px] font-semibold text-on-surface-variant hover:text-error"
                                  >
                                    <Trash2 className="w-2.5 h-2.5" />
                                    <span>Remove</span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              if (q.type === 'short_text' || q.type === 'date' || q.type === 'time') {
                const htmlType =
                  q.type === 'date'
                    ? 'date'
                    : q.type === 'time'
                    ? 'time'
                    : 'text';
                return (
                  <div key={q.id} className="flex flex-col gap-1.5">
                    <label
                      htmlFor={`sadhak-q-${q.id}`}
                      className="text-xs font-semibold text-on-surface"
                    >
                      {q.title} {q.required ? '*' : ''}
                    </label>
                    {q.description && (
                      <span className="text-[11px] text-on-surface-variant">
                        {q.description}
                      </span>
                    )}
                    <input
                      id={`sadhak-q-${q.id}`}
                      data-testid={`sadhak-input-${q.id}`}
                      type={htmlType}
                      value={stringVal}
                      onChange={(e) => onAnswerChange(q.id, e.target.value)}
                      placeholder={q.placeholder || 'Enter your response'}
                      className="px-4 py-3 rounded-xl bg-surface-container border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                    />
                  </div>
                );
              }

              if (q.type === 'paragraph') {
                return (
                  <div key={q.id} className="flex flex-col gap-1.5">
                    <label
                      htmlFor={`sadhak-q-${q.id}`}
                      className="text-xs font-semibold text-on-surface"
                    >
                      {q.title} {q.required ? '*' : ''}
                    </label>
                    {q.description && (
                      <span className="text-[11px] text-on-surface-variant">
                        {q.description}
                      </span>
                    )}
                    <textarea
                      id={`sadhak-q-${q.id}`}
                      data-testid={`sadhak-input-${q.id}`}
                      rows={3}
                      value={stringVal}
                      onChange={(e) => onAnswerChange(q.id, e.target.value)}
                      placeholder={q.placeholder || 'Share details here...'}
                      className="px-4 py-2.5 rounded-xl bg-surface-container border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary resize-none"
                    />
                  </div>
                );
              }

              if (q.type === 'dropdown') {
                return (
                  <div key={q.id} className="flex flex-col gap-1.5">
                    <label
                      htmlFor={`sadhak-q-${q.id}`}
                      className="text-xs font-semibold text-on-surface"
                    >
                      {q.title} {q.required ? '*' : ''}
                    </label>
                    <select
                      id={`sadhak-q-${q.id}`}
                      data-testid={`sadhak-input-${q.id}`}
                      value={stringVal}
                      onChange={(e) => onAnswerChange(q.id, e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface-container border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                    >
                      <option value="">Select an option</option>
                      {(q.options || []).map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              }

              if (q.type === 'radio') {
                return (
                  <div key={q.id} className="flex flex-col gap-2">
                    <span className="text-xs font-semibold text-on-surface leading-relaxed">
                      {q.title} {q.required ? '*' : ''}
                    </span>
                    {q.description && (
                      <span className="text-[11px] text-on-surface-variant">
                        {q.description}
                      </span>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {(q.options || []).map((opt) => {
                        const selected = stringVal === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            data-testid={`sadhak-radio-${q.id}-${opt.slice(0, 14).replace(/\W+/g, '-').toLowerCase()}`}
                            onClick={() => onAnswerChange(q.id, opt)}
                            className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors text-left ${
                              selected
                                ? 'bg-primary-container text-on-primary border-primary'
                                : 'bg-surface-container text-on-surface-variant border-outline-variant/25 hover:text-on-surface'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              if (q.type === 'scale') {
                const low = q.scaleLow ?? 1;
                const high = q.scaleHigh ?? 5;
                const steps: number[] = [];
                for (let n = low; n <= high; n += 1) steps.push(n);
                return (
                  <div key={q.id} className="flex flex-col gap-2">
                    <span className="text-xs font-semibold text-on-surface">
                      {q.title} {q.required ? '*' : ''}
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {q.scaleLowLabel && (
                        <span className="text-[11px] text-on-surface-variant">
                          {q.scaleLowLabel}
                        </span>
                      )}
                      {steps.map((val) => {
                        const selected = stringVal === String(val);
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() => onAnswerChange(q.id, String(val))}
                            className={`w-9 h-9 rounded-lg text-xs font-bold border transition-colors ${
                              selected
                                ? 'bg-primary-container text-on-primary border-primary'
                                : 'bg-surface-container text-on-surface-variant border-outline-variant/25 hover:text-on-surface'
                            }`}
                          >
                            {val}
                          </button>
                        );
                      })}
                      {q.scaleHighLabel && (
                        <span className="text-[11px] text-on-surface-variant">
                          {q.scaleHighLabel}
                        </span>
                      )}
                    </div>
                  </div>
                );
              }

              // checkbox
              const isDeclBox = q.id === 'sadhak-declarations';
              const allChecked =
                Array.isArray(q.options) &&
                q.options.length > 0 &&
                arrayVal.length === q.options.length;
              return (
                <div key={q.id} className="flex flex-col gap-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-on-surface">
                      {q.title} {q.required ? '*' : ''}
                    </span>
                    {isDeclBox && q.options && (
                      <button
                        type="button"
                        data-testid="sadhak-accept-all-declarations"
                        onClick={() =>
                          onAnswerChange(
                            q.id,
                            allChecked ? [] : [...(q.options || [])]
                          )
                        }
                        className="text-[11px] font-semibold text-primary hover:underline"
                      >
                        {allChecked
                          ? 'Uncheck All'
                          : `Accept All ${q.options.length} Statements`}
                      </button>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    {(q.options || []).map((opt) => {
                      const checked = arrayVal.includes(opt);
                      return (
                        <label
                          key={opt}
                          className="flex items-start gap-2.5 text-xs text-on-surface-variant cursor-pointer leading-relaxed"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleCheckboxOption(q.id, opt)}
                            className="mt-0.5 accent-tertiary shrink-0"
                          />
                          <span className={checked ? 'text-on-surface' : ''}>
                            {opt}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      <div className="rounded-xl bg-surface-container-low border border-outline-variant/20 px-4 py-3 flex items-center gap-2 text-[11px] text-on-surface-variant">
        <ShieldCheck className="w-4 h-4 text-tertiary shrink-0" />
        <span>
          Your Sadhak Registration details and uploaded documents apply seamlessly to {courseTitle} ({tierLabel}) and are attached automatically to your AtmaSaadhaan enrollment record.
        </span>
      </div>

      <button
        type="submit"
        data-testid="sadhak-submit-form-btn"
        className="w-full py-3.5 px-6 rounded-full bg-secondary text-on-secondary text-xs font-bold uppercase tracking-wider hover:bg-primary-container hover:text-on-primary transition-colors inline-flex items-center justify-center gap-2 shadow-md"
      >
        <span>Submit Sadhak Registration &amp; Proceed to Payment</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};
