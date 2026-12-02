import {
  SadhakFormQuestion,
  SadhakFormSchema,
  SadhakUploadedFile,
} from '../types.js';

export const SADHAK_GOOGLE_FORM_ID =
  '1EfubmHFIKIQhpUkz2y-aUVnpfFy437sk1H299MvVquE';
export const SADHAK_GOOGLE_FORM_EDIT_URL = `https://docs.google.com/forms/d/${SADHAK_GOOGLE_FORM_ID}/edit`;
export const SADHAK_GOOGLE_FORM_VIEW_URL = `https://docs.google.com/forms/d/${SADHAK_GOOGLE_FORM_ID}/viewform`;

export const MAX_SADHAK_UPLOAD_MB = 5;
export const MAX_SADHAK_UPLOAD_BYTES = MAX_SADHAK_UPLOAD_MB * 1024 * 1024;

export const ALLOWED_SADHAK_MIME_TYPES: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'application/pdf': '.pdf',
};

export type SadhakFormAnswers = Record<string, string | string[]>;

export const DEFAULT_SADHAK_FORM_SCHEMA: SadhakFormSchema = {
  formId: SADHAK_GOOGLE_FORM_ID,
  title: 'Sadhak Registration',
  description:
    'Official Sadhak Registration & Student Document Verification Form for all AtmaSaadhaan Teacher Training Courses (TTC). Please complete all Sadhak details and upload your photograph and identity documents.',
  source: 'default_sadhak_template',
  questions: [
    {
      id: 'sadhak-spiritual-name',
      sectionTitle: 'Personal & Sadhak Identity',
      title: 'Spiritual / Sadhak Name (if initiated, or leave blank)',
      type: 'short_text',
      required: false,
      placeholder: 'Optional initiated or spiritual name',
    },
    {
      id: 'sadhak-dob',
      sectionTitle: 'Personal & Sadhak Identity',
      title: 'Date of Birth',
      type: 'date',
      required: true,
    },
    {
      id: 'sadhak-gender',
      sectionTitle: 'Personal & Sadhak Identity',
      title: 'Gender',
      type: 'radio',
      required: true,
      options: ['Female', 'Male', 'Non-binary / Other', 'Prefer not to say'],
    },
    {
      id: 'sadhak-nationality',
      sectionTitle: 'Personal & Sadhak Identity',
      title: 'Nationality & Country / City of Residence',
      type: 'short_text',
      required: true,
      placeholder: 'e.g., Indian · Kolkata / British · London (GMT)',
    },
    {
      id: 'sadhak-address',
      sectionTitle: 'Personal & Sadhak Identity',
      title: 'Full Residential Address (for TTC Certification & Records)',
      type: 'paragraph',
      required: true,
      placeholder: 'House/Street, City, State/Province, Postal Code, Country',
    },
    {
      id: 'sadhak-emergency-contact',
      sectionTitle: 'Personal & Sadhak Identity',
      title: 'Emergency Contact Name, Relationship & Phone Number',
      type: 'short_text',
      required: true,
      placeholder: 'e.g., Rajesh Sharma (Spouse) · +91 98300 00000',
    },
    {
      id: 'sadhak-prior-practice',
      sectionTitle: 'Yogic Practice, Health & Readiness',
      title: 'Current Sadhana & Teaching Experience Level',
      type: 'radio',
      required: true,
      options: [
        'Complete Beginner (Seeking Foundational Training)',
        'Personal Practitioner (Under 1 Year)',
        'Dedicated Practitioner (1–3 Years)',
        'Experienced Practitioner / Certified Teacher (3+ Years)',
      ],
    },
    {
      id: 'sadhak-health-status',
      sectionTitle: 'Yogic Practice, Health & Readiness',
      title:
        'Do you have any medical condition, spinal/joint injury, recent surgery, pregnancy, or psychological condition relevant to TTC practice?',
      type: 'radio',
      required: true,
      options: [
        'No — medically fit for full yogic/energetic practice',
        'Yes — details shared below',
        'Prefer to discuss privately before training',
      ],
    },
    {
      id: 'sadhak-health-details',
      sectionTitle: 'Yogic Practice, Health & Readiness',
      title: 'Health, Medication, or Physical Limitation Notes',
      description: 'Write "None" if not applicable.',
      type: 'paragraph',
      required: false,
      placeholder:
        'Mention any relevant medications, injuries, or conditions (or write None)...',
    },
    {
      id: 'sadhak-intention',
      sectionTitle: 'Yogic Practice, Health & Readiness',
      title: 'Why are you joining this TTC Course as a Sadhak?',
      type: 'paragraph',
      required: true,
      placeholder:
        'Share your spiritual intention, teaching aspirations, and what draws you to this lineage...',
    },
    {
      id: 'sadhak-doc-photo',
      sectionTitle: 'Documents & Images Upload (Required for TTC)',
      title: 'Passport-Size Photograph (Clear Face Image)',
      description:
        'Used for your Sadhak enrollment record and TTC completion certificate. Accepted: JPG, PNG, WEBP (max 5 MB).',
      type: 'file_upload',
      required: true,
      acceptTypes: ['IMAGE'],
      maxFiles: 1,
      maxFileSizeMb: MAX_SADHAK_UPLOAD_MB,
    },
    {
      id: 'sadhak-doc-id',
      sectionTitle: 'Documents & Images Upload (Required for TTC)',
      title: 'Government Photo ID (Aadhaar Card / Passport / Driving License)',
      description:
        'Upload clear front/back image or scanned PDF of your official photo ID. Accepted: JPG, PNG, WEBP, PDF (max 5 MB).',
      type: 'file_upload',
      required: true,
      acceptTypes: ['IMAGE', 'PDF'],
      maxFiles: 2,
      maxFileSizeMb: MAX_SADHAK_UPLOAD_MB,
    },
    {
      id: 'sadhak-doc-certificates',
      sectionTitle: 'Documents & Images Upload (Required for TTC)',
      title:
        'Prior Yoga / Healing Certificates or Academic Qualification (Optional)',
      description:
        'Upload any prior Yoga/Reiki/Mindfulness certificates or highest education document if applicable.',
      type: 'file_upload',
      required: false,
      acceptTypes: ['IMAGE', 'PDF'],
      maxFiles: 3,
      maxFileSizeMb: MAX_SADHAK_UPLOAD_MB,
    },
    {
      id: 'sadhak-doc-supporting',
      sectionTitle: 'Documents & Images Upload (Required for TTC)',
      title:
        'Additional Supporting Document / Signed Medical Clearance (Optional)',
      description:
        'Upload any extra supporting document, doctor clearance note, or signed letter if applicable.',
      type: 'file_upload',
      required: false,
      acceptTypes: ['IMAGE', 'PDF'],
      maxFiles: 2,
      maxFileSizeMb: MAX_SADHAK_UPLOAD_MB,
    },
    {
      id: 'sadhak-declarations',
      sectionTitle: 'Sadhak Code of Ethics & Declarations',
      title: 'Sadhak TTC Declarations (Please confirm all statements)',
      type: 'checkbox',
      required: true,
      options: [
        'I confirm that all details, photographs, and identity documents uploaded in this Sadhak Registration are true and belong to me.',
        'I understand that yogic, breathwork, sound, and energetic teacher training does not substitute for licensed medical care.',
        'I agree to maintain Sadhak discipline, confidentiality, and respectful conduct throughout live online or Kolkata Sanctuary cohorts.',
        'I commit to regular attendance, self-practice, and ethical teaching standards toward certification.',
      ],
    },
  ],
};

export function createInitialSadhakAnswers(
  schema: SadhakFormSchema = DEFAULT_SADHAK_FORM_SCHEMA
): SadhakFormAnswers {
  const answers: SadhakFormAnswers = {};
  for (const q of schema.questions) {
    if (q.type === 'checkbox') {
      answers[q.id] = [];
    } else if (q.type !== 'file_upload') {
      answers[q.id] = '';
    }
  }
  return answers;
}

export function extractGoogleFormId(input: string): string {
  const trimmed = String(input || '').trim();
  if (!trimmed) return SADHAK_GOOGLE_FORM_ID;
  const urlMatch = trimmed.match(/\/forms\/d\/([A-Za-z0-9_-]{10,})/);
  if (urlMatch?.[1]) return urlMatch[1];
  if (/^[A-Za-z0-9_-]{15,}$/.test(trimmed)) return trimmed;
  return SADHAK_GOOGLE_FORM_ID;
}

function isCoreContactQuestion(title: string, qType: SadhakFormQuestion['type']): boolean {
  if (qType !== 'short_text') return false;
  const normalized = title.trim().toLowerCase();
  return (
    normalized === 'name' ||
    normalized === 'full name' ||
    normalized === 'your name' ||
    normalized === 'email' ||
    normalized === 'email address' ||
    normalized === 'phone' ||
    normalized === 'phone number' ||
    normalized === 'whatsapp number' ||
    normalized === 'contact number'
  );
}

interface RawGoogleFormQuestion {
  questionId?: string;
  required?: boolean;
  textQuestion?: { paragraph?: boolean };
  choiceQuestion?: {
    type?: 'RADIO' | 'CHECKBOX' | 'DROP_DOWN';
    options?: Array<{ value?: string; isOther?: boolean }>;
  };
  dateQuestion?: { includeTime?: boolean; includeYear?: boolean };
  timeQuestion?: { duration?: boolean };
  scaleQuestion?: {
    low?: number;
    high?: number;
    lowLabel?: string;
    highLabel?: string;
  };
  fileUploadQuestion?: {
    folderId?: string;
    types?: string[];
    maxFiles?: number;
    maxFileSize?: string | number;
  };
}

interface RawGoogleFormItem {
  itemId?: string;
  title?: string;
  description?: string;
  pageBreakItem?: Record<string, unknown>;
  questionItem?: {
    question?: RawGoogleFormQuestion;
  };
  questionGroupItem?: {
    questions?: RawGoogleFormQuestion[];
    grid?: {
      columns?: {
        type?: 'RADIO' | 'CHECKBOX';
        options?: Array<{ value?: string }>;
      };
    };
  };
}

export interface RawGoogleFormApiResponse {
  formId?: string;
  info?: {
    title?: string;
    description?: string;
  };
  items?: RawGoogleFormItem[];
}

function mapGoogleFileTypes(
  rawTypes?: string[]
): ('IMAGE' | 'PDF' | 'DOCUMENT')[] {
  if (!Array.isArray(rawTypes) || rawTypes.length === 0) {
    return ['IMAGE', 'PDF'];
  }
  const result = new Set<'IMAGE' | 'PDF' | 'DOCUMENT'>();
  for (const t of rawTypes) {
    const upper = String(t).toUpperCase();
    if (upper === 'IMAGE') result.add('IMAGE');
    else if (upper === 'PDF') result.add('PDF');
    else if (upper === 'DOCUMENT' || upper === 'ANY') {
      result.add('IMAGE');
      result.add('PDF');
      result.add('DOCUMENT');
    }
  }
  return result.size > 0 ? Array.from(result) : ['IMAGE', 'PDF'];
}

export function parseGoogleFormToSadhakSchema(
  rawForm: RawGoogleFormApiResponse,
  options?: {
    formId?: string;
    syncedByEmail?: string;
    dedupeCoreIdentity?: boolean;
  }
): SadhakFormSchema {
  const formId = options?.formId || rawForm.formId || SADHAK_GOOGLE_FORM_ID;
  const dedupeCoreIdentity = options?.dedupeCoreIdentity ?? true;
  const questions: SadhakFormQuestion[] = [];
  let activeSection = 'Sadhak Details';

  const items = Array.isArray(rawForm.items) ? rawForm.items : [];
  items.forEach((item, index) => {
    if (item.pageBreakItem) {
      activeSection = String(item.title || activeSection).trim() || activeSection;
      return;
    }

    const itemTitle = String(item.title || `Question ${index + 1}`).trim();
    const itemDesc = item.description ? String(item.description).trim() : undefined;

    if (item.questionItem?.question) {
      const q = item.questionItem.question;
      const qId = String(q.questionId || item.itemId || `gf-q-${index}`);
      const required = Boolean(q.required);

      if (q.fileUploadQuestion) {
        const rawBytes = Number(q.fileUploadQuestion.maxFileSize || 0);
        const maxMb =
          rawBytes > 0
            ? Math.min(5, Math.max(1, Math.round(rawBytes / (1024 * 1024))))
            : MAX_SADHAK_UPLOAD_MB;
        questions.push({
          id: qId,
          sectionTitle: activeSection,
          title: itemTitle,
          description: itemDesc,
          type: 'file_upload',
          required,
          acceptTypes: mapGoogleFileTypes(q.fileUploadQuestion.types),
          maxFiles: Number(q.fileUploadQuestion.maxFiles) || 2,
          maxFileSizeMb: maxMb,
        });
        return;
      }

      if (q.choiceQuestion) {
        const mappedType =
          q.choiceQuestion.type === 'CHECKBOX'
            ? 'checkbox'
            : q.choiceQuestion.type === 'DROP_DOWN'
            ? 'dropdown'
            : 'radio';
        const optionsList = (q.choiceQuestion.options || [])
          .map((opt) => String(opt.value || '').trim())
          .filter(Boolean);
        const hasOther = (q.choiceQuestion.options || []).some((opt) =>
          Boolean(opt.isOther)
        );
        questions.push({
          id: qId,
          sectionTitle: activeSection,
          title: itemTitle,
          description: itemDesc,
          type: mappedType,
          required,
          options: optionsList,
          hasOtherOption: hasOther,
        });
        return;
      }

      if (q.dateQuestion) {
        questions.push({
          id: qId,
          sectionTitle: activeSection,
          title: itemTitle,
          description: itemDesc,
          type: 'date',
          required,
        });
        return;
      }

      if (q.timeQuestion) {
        questions.push({
          id: qId,
          sectionTitle: activeSection,
          title: itemTitle,
          description: itemDesc,
          type: 'time',
          required,
        });
        return;
      }

      if (q.scaleQuestion) {
        questions.push({
          id: qId,
          sectionTitle: activeSection,
          title: itemTitle,
          description: itemDesc,
          type: 'scale',
          required,
          scaleLow: q.scaleQuestion.low ?? 1,
          scaleHigh: q.scaleQuestion.high ?? 5,
          scaleLowLabel: q.scaleQuestion.lowLabel,
          scaleHighLabel: q.scaleQuestion.highLabel,
        });
        return;
      }

      const textType = q.textQuestion?.paragraph ? 'paragraph' : 'short_text';
      if (dedupeCoreIdentity && isCoreContactQuestion(itemTitle, textType)) {
        return;
      }

      questions.push({
        id: qId,
        sectionTitle: activeSection,
        title: itemTitle,
        description: itemDesc,
        type: textType,
        required,
      });
      return;
    }

    if (item.questionGroupItem?.questions?.length) {
      const colType =
        item.questionGroupItem.grid?.columns?.type === 'CHECKBOX'
          ? 'checkbox'
          : 'radio';
      const colOptions = (item.questionGroupItem.grid?.columns?.options || [])
        .map((opt) => String(opt.value || '').trim())
        .filter(Boolean);
      item.questionGroupItem.questions.forEach((rowQ, rIdx) => {
        questions.push({
          id: String(rowQ.questionId || `${item.itemId || index}-row-${rIdx}`),
          sectionTitle: activeSection,
          title: `${itemTitle} — Row ${rIdx + 1}`,
          description: itemDesc,
          type: colType,
          required: Boolean(rowQ.required),
          options: colOptions,
        });
      });
    }
  });

  return {
    formId,
    title: String(rawForm.info?.title || 'Sadhak Registration').trim(),
    description: String(
      rawForm.info?.description || DEFAULT_SADHAK_FORM_SCHEMA.description
    ).trim(),
    source: 'google_forms_api',
    syncedAt: new Date().toISOString(),
    syncedByEmail: options?.syncedByEmail,
    questions:
      questions.length > 0 ? questions : DEFAULT_SADHAK_FORM_SCHEMA.questions,
  };
}

export function formatFileSizeLabel(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function validateUploadedFileCandidate(
  mimeType: string,
  sizeBytes: number,
  acceptTypes?: ('IMAGE' | 'PDF' | 'DOCUMENT')[]
): string | null {
  const cleanMime = String(mimeType || '').toLowerCase().trim();
  if (!ALLOWED_SADHAK_MIME_TYPES[cleanMime]) {
    return 'Unsupported file type. Please upload a JPG, PNG, WEBP image or PDF document.';
  }
  if (acceptTypes && acceptTypes.length > 0) {
    const isImage = cleanMime.startsWith('image/');
    const isPdf = cleanMime === 'application/pdf';
    if (isImage && !acceptTypes.includes('IMAGE') && !acceptTypes.includes('DOCUMENT')) {
      return 'Please upload a PDF document for this slot.';
    }
    if (isPdf && !acceptTypes.includes('PDF') && !acceptTypes.includes('DOCUMENT')) {
      return 'Please upload an image file (JPG, PNG, or WEBP) for this photograph slot.';
    }
  }
  if (!Number.isFinite(sizeBytes) || sizeBytes <= 0) {
    return 'Selected file is empty.';
  }
  if (sizeBytes > MAX_SADHAK_UPLOAD_BYTES) {
    return `File exceeds ${MAX_SADHAK_UPLOAD_MB} MB limit. Please upload a smaller image or PDF.`;
  }
  return null;
}

export function validateSadhakFormSubmission(
  schema: SadhakFormSchema,
  answers: SadhakFormAnswers,
  uploadedFiles: SadhakUploadedFile[]
): string | null {
  for (const q of schema.questions) {
    if (!q.required) continue;

    if (q.type === 'file_upload') {
      const filesForSlot = uploadedFiles.filter((f) => f.slotKey === q.id);
      if (filesForSlot.length === 0) {
        return `Please upload required file for "${q.title}".`;
      }
      continue;
    }

    const val = answers[q.id];
    if (q.type === 'checkbox') {
      const selected = Array.isArray(val) ? val : [];
      if (selected.length === 0) {
        return `Please complete "${q.title}".`;
      }
      if (
        q.id === 'sadhak-declarations' &&
        Array.isArray(q.options) &&
        selected.length < q.options.length
      ) {
        return 'Please accept all Sadhak Code of Ethics & Declaration statements before continuing.';
      }
      continue;
    }

    if (typeof val !== 'string' || !val.trim()) {
      return `Please complete required Sadhak Registration field: "${q.title}".`;
    }
  }
  return null;
}

export function formatSadhakRegistrationNotes(params: {
  courseTitle: string;
  tierLabel: string;
  schema: SadhakFormSchema;
  answers: SadhakFormAnswers;
  uploadedFiles: SadhakUploadedFile[];
}): string {
  const { courseTitle, tierLabel, schema, answers, uploadedFiles } = params;
  const lines: string[] = [
    `Sadhak Registration (${schema.title})`,
    `TTC Course: ${courseTitle} — ${tierLabel}`,
    `Schema Source: ${
      schema.source === 'google_forms_api'
        ? `Synced from Google Form (${schema.formId})`
        : 'Dedicated Website Sadhak Form'
    }`,
    '----------------------------------------',
  ];

  for (const q of schema.questions) {
    if (q.type === 'file_upload') {
      const docs = uploadedFiles.filter((f) => f.slotKey === q.id);
      if (docs.length > 0) {
        lines.push(
          `${q.title}: ${docs
            .map((d) => `${d.originalName} (${formatFileSizeLabel(d.sizeBytes)})`)
            .join(', ')}`
        );
      } else {
        lines.push(`${q.title}: Not attached`);
      }
      continue;
    }

    const ans = answers[q.id];
    if (Array.isArray(ans)) {
      if (ans.length > 0) {
        lines.push(`${q.title}: ${ans.join(' | ')}`);
      }
    } else if (typeof ans === 'string' && ans.trim()) {
      lines.push(`${q.title}: ${ans.trim()}`);
    }
  }

  return lines.join('\n');
}
