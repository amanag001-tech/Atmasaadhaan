import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  Auth,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

export const GMAIL_SEND_SCOPE = 'https://www.googleapis.com/auth/gmail.send';
export const FORMS_READONLY_SCOPE =
  'https://www.googleapis.com/auth/forms.body.readonly';

export interface GmailAuthState {
  userEmail: string | null;
  displayName: string | null;
  hasActiveToken: boolean;
  accessToken: string | null;
}

// Keep Google OAuth access token strictly in JS memory (never localStorage/sessionStorage).
let cachedAccessToken: string | null = null;
let currentUser: User | null = null;
let authInstance: Auth | null = null;
let authListenerInitialized = false;
const listeners = new Set<(state: GmailAuthState) => void>();

function notifyListeners(): void {
  const snapshot = getGmailAuthState();
  listeners.forEach((cb) => cb(snapshot));
}

function getFirebaseAuth(): Auth {
  if (!authInstance) {
    const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    authInstance = getAuth(app);
  }

  if (!authListenerInitialized && typeof window !== 'undefined') {
    authListenerInitialized = true;
    onAuthStateChanged(authInstance, (user) => {
      currentUser = user;
      if (!user) {
        cachedAccessToken = null;
      }
      notifyListeners();
    });
  }

  return authInstance;
}

export function getGmailAuthState(): GmailAuthState {
  return {
    userEmail: currentUser?.email ?? null,
    displayName: currentUser?.displayName ?? null,
    hasActiveToken: Boolean(cachedAccessToken),
    accessToken: cachedAccessToken,
  };
}

export function subscribeGmailAuth(
  listener: (state: GmailAuthState) => void
): () => void {
  if (typeof window !== 'undefined') {
    getFirebaseAuth();
  }
  listeners.add(listener);
  listener(getGmailAuthState());
  return () => {
    listeners.delete(listener);
  };
}

export function clearGmailAccessToken(): void {
  cachedAccessToken = null;
  notifyListeners();
}

export async function signInWithGoogleWorkspace(): Promise<GmailAuthState> {
  const auth = getFirebaseAuth();
  const provider = new GoogleAuthProvider();
  provider.addScope(GMAIL_SEND_SCOPE);
  provider.addScope(FORMS_READONLY_SCOPE);
  provider.setCustomParameters({
    prompt: 'consent select_account',
    login_hint: 'atmasaadhaan@gmail.com',
  });

  const result = await signInWithPopup(auth, provider);
  const credential = GoogleAuthProvider.credentialFromResult(result);
  cachedAccessToken = credential?.accessToken ?? null;
  currentUser = result.user;
  notifyListeners();
  return getGmailAuthState();
}

export async function signInWithGmail(): Promise<GmailAuthState> {
  return signInWithGoogleWorkspace();
}

export async function signOutGmail(): Promise<void> {
  const auth = getFirebaseAuth();
  cachedAccessToken = null;
  currentUser = null;
  await signOut(auth);
  notifyListeners();
}
