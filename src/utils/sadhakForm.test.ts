import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createInitialSadhakAnswers,
  DEFAULT_SADHAK_FORM_SCHEMA,
  extractGoogleFormId,
  formatSadhakRegistrationNotes,
  MAX_SADHAK_UPLOAD_BYTES,
  parseGoogleFormToSadhakSchema,
  SADHAK_GOOGLE_FORM_ID,
  validateSadhakFormSubmission,
  validateUploadedFileCandidate,
} from './sadhakForm';
import { SadhakUploadedFile } from '../types';

test('DEFAULT_SADHAK_FORM_SCHEMA includes Sadhak fields and document/image upload slots', () => {
  assert.equal(DEFAULT_SADHAK_FORM_SCHEMA.formId, SADHAK_GOOGLE_FORM_ID);
  assert.equal(DEFAULT_SADHAK_FORM_SCHEMA.title, 'Sadhak Registration');
  const uploadQuestions = DEFAULT_SADHAK_FORM_SCHEMA.questions.filter(
    (q) => q.type === 'file_upload'
  );
  assert.ok(uploadQuestions.length >= 4);
  const requiredUploads = uploadQuestions.filter((q) => q.required);
  assert.ok(requiredUploads.length >= 2);
});

test('extractGoogleFormId extracts ID from edit or viewform URL', () => {
  assert.equal(
    extractGoogleFormId(
      'https://docs.google.com/forms/d/1EfubmHFIKIQhpUkz2y-aUVnpfFy437sk1H299MvVquE/edit?usp=forms_home'
    ),
    '1EfubmHFIKIQhpUkz2y-aUVnpfFy437sk1H299MvVquE'
  );
  assert.equal(
    extractGoogleFormId('1EfubmHFIKIQhpUkz2y-aUVnpfFy437sk1H299MvVquE'),
    '1EfubmHFIKIQhpUkz2y-aUVnpfFy437sk1H299MvVquE'
  );
});

test('parseGoogleFormToSadhakSchema converts Google Forms API v1 items including fileUploadQuestion', () => {
  const parsed = parseGoogleFormToSadhakSchema(
    {
      formId: SADHAK_GOOGLE_FORM_ID,
      info: {
        title: 'Sadhak Registration',
        description: 'Official TTC student registration & documents.',
      },
      items: [
        {
          itemId: 'sec-1',
          title: 'Personal Details',
          pageBreakItem: {},
        },
        {
          itemId: 'q-name',
          title: 'Full Name',
          questionItem: {
            question: { questionId: 'id-name', required: true, textQuestion: {} },
          },
        },
        {
          itemId: 'q-city',
          title: 'Permanent City & Address',
          questionItem: {
            question: {
              questionId: 'id-address',
              required: true,
              textQuestion: { paragraph: true },
            },
          },
        },
        {
          itemId: 'q-mode',
          title: 'Batch Preference',
          questionItem: {
            question: {
              questionId: 'id-batch',
              required: true,
              choiceQuestion: {
                type: 'RADIO',
                options: [{ value: 'Morning' }, { value: 'Evening' }],
              },
            },
          },
        },
        {
          itemId: 'q-photo',
          title: 'Upload Recent Passport Image',
          questionItem: {
            question: {
              questionId: 'id-photo',
              required: true,
              fileUploadQuestion: {
                folderId: 'folder-1',
                types: ['IMAGE'],
                maxFiles: 1,
                maxFileSize: '5242880',
              },
            },
          },
        },
      ],
    },
    { syncedByEmail: 'atmasaadhaan@gmail.com', dedupeCoreIdentity: true }
  );

  assert.equal(parsed.source, 'google_forms_api');
  assert.equal(parsed.syncedByEmail, 'atmasaadhaan@gmail.com');
  // Core 'Full Name' deduped so address, batch, and file upload remain
  assert.equal(parsed.questions.length, 3);
  assert.equal(parsed.questions[0].type, 'paragraph');
  assert.equal(parsed.questions[0].sectionTitle, 'Personal Details');
  assert.equal(parsed.questions[1].type, 'radio');
  assert.deepEqual(parsed.questions[1].options, ['Morning', 'Evening']);
  assert.equal(parsed.questions[2].type, 'file_upload');
  assert.deepEqual(parsed.questions[2].acceptTypes, ['IMAGE']);
  assert.equal(parsed.questions[2].maxFiles, 1);
});

test('validateUploadedFileCandidate rejects unsupported mime types and oversized files', () => {
  assert.ok(validateUploadedFileCandidate('text/html', 1024, ['IMAGE', 'PDF']));
  assert.ok(
    validateUploadedFileCandidate('application/pdf', 1024, ['IMAGE'])
  );
  assert.ok(
    validateUploadedFileCandidate(
      'image/png',
      MAX_SADHAK_UPLOAD_BYTES + 10,
      ['IMAGE']
    )
  );
  assert.equal(validateUploadedFileCandidate('image/jpeg', 250000, ['IMAGE']), null);
  assert.equal(
    validateUploadedFileCandidate('application/pdf', 500000, ['IMAGE', 'PDF']),
    null
  );
});

test('validateSadhakFormSubmission enforces required fields, documents, and all declarations', () => {
  const answers = createInitialSadhakAnswers(DEFAULT_SADHAK_FORM_SCHEMA);
  const missingErr = validateSadhakFormSubmission(
    DEFAULT_SADHAK_FORM_SCHEMA,
    answers,
    []
  );
  assert.ok(missingErr);

  answers['sadhak-dob'] = '1994-05-14';
  answers['sadhak-gender'] = 'Female';
  answers['sadhak-nationality'] = 'Indian · Kolkata';
  answers['sadhak-address'] = 'Salt Lake Sector I, Kolkata 700064, India';
  answers['sadhak-emergency-contact'] = 'Ananya Sen · +91 9830011223';
  answers['sadhak-prior-practice'] = 'Dedicated Practitioner (1–3 Years)';
  answers['sadhak-health-status'] = 'No — medically fit for full yogic/energetic practice';
  answers['sadhak-intention'] = 'Deepen sadhana and teach authentic yoga.';
  const declQuestion = DEFAULT_SADHAK_FORM_SCHEMA.questions.find(
    (q) => q.id === 'sadhak-declarations'
  )!;
  answers['sadhak-declarations'] = [...(declQuestion.options || [])];

  // Missing required passport photo should trigger error
  const photoMissingErr = validateSadhakFormSubmission(
    DEFAULT_SADHAK_FORM_SCHEMA,
    answers,
    []
  );
  assert.match(String(photoMissingErr), /Passport-Size Photograph/i);

  const mockFiles: SadhakUploadedFile[] = [
    {
      id: 'f1',
      slotKey: 'sadhak-doc-photo',
      slotLabel: 'Passport-Size Photograph',
      originalName: 'portrait.jpg',
      storedName: 'sadhak-1-aaaaaaaa.jpg',
      mimeType: 'image/jpeg',
      sizeBytes: 120000,
      url: '/uploads/sadhak-1-aaaaaaaa.jpg',
      uploadedAt: '2026-12-02T00:00:00.000Z',
    },
    {
      id: 'f2',
      slotKey: 'sadhak-doc-id',
      slotLabel: 'Government Photo ID',
      originalName: 'id.pdf',
      storedName: 'sadhak-2-bbbbbbbb.pdf',
      mimeType: 'application/pdf',
      sizeBytes: 240000,
      url: '/uploads/sadhak-2-bbbbbbbb.pdf',
      uploadedAt: '2026-12-02T00:00:00.000Z',
    },
  ];

  assert.equal(
    validateSadhakFormSubmission(DEFAULT_SADHAK_FORM_SCHEMA, answers, mockFiles),
    null
  );

  const formatted = formatSadhakRegistrationNotes({
    courseTitle: 'Yoga TTC',
    tierLabel: '200-Hour Certified Yoga TTC',
    schema: DEFAULT_SADHAK_FORM_SCHEMA,
    answers,
    uploadedFiles: mockFiles,
  });
  assert.match(formatted, /Sadhak Registration/);
  assert.match(formatted, /portrait\.jpg/);
  assert.match(formatted, /id\.pdf/);
});
