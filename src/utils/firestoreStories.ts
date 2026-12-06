import {
  collection,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  filterLocalStoriesPendingCloudSync,
  parseFirestoreStoryDoc,
  sanitizeStoryForFirestorePayload,
  sortStudentStoriesNewestFirst,
} from './firestoreStoryMapper';
import { StudentStoryItem } from './testimonials';

const COLLECTION_NAME = 'student_stories';
const backfilledStoryIds = new Set<string>();

export async function publishStudentStoryToFirestore(
  story: StudentStoryItem
): Promise<StudentStoryItem> {
  const payload = sanitizeStoryForFirestorePayload(story);
  const path = `${COLLECTION_NAME}/${payload.id}`;

  try {
    await setDoc(doc(db, COLLECTION_NAME, payload.id), {
      ...payload,
      createdAt: serverTimestamp(),
    });
    return {
      ...story,
      ...payload,
      isUserSubmitted: true,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function subscribeToStudentStories(
  onStories: (stories: StudentStoryItem[]) => void
): () => void {
  const liveQuery = query(
    collection(db, COLLECTION_NAME),
    where('isUserSubmitted', '==', true),
    limit(50)
  );

  return onSnapshot(
    liveQuery,
    (snapshot) => {
      const parsed: StudentStoryItem[] = [];
      snapshot.forEach((docSnap) => {
        const story = parseFirestoreStoryDoc(
          docSnap.id,
          docSnap.data() as Record<string, unknown>
        );
        if (story) {
          parsed.push(story);
        }
      });
      onStories(sortStudentStoriesNewestFirst(parsed));
    },
    (error) => {
      console.warn(
        '[Firestore] student_stories listener paused:',
        error instanceof Error ? error.message : String(error)
      );
    }
  );
}

export async function backfillLocalStoriesToFirestore(
  localStories: StudentStoryItem[],
  cloudStories: StudentStoryItem[]
): Promise<number> {
  const pending = filterLocalStoriesPendingCloudSync(localStories, cloudStories).filter(
    (story) => !backfilledStoryIds.has(story.id)
  );

  let syncedCount = 0;
  for (const story of pending) {
    backfilledStoryIds.add(story.id);
    try {
      await publishStudentStoryToFirestore(story);
      syncedCount += 1;
    } catch {
      // Structured error logged in handleFirestoreError; avoid crashing passive backfill
    }
  }
  return syncedCount;
}
