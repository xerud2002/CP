'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import type { User as FirebaseUser } from 'firebase/auth';
import { User, UserRole } from '@/types';

interface AuthContextType {
  user: User | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (email: string, password: string, role: UserRole) => Promise<User>;
  loginWithGoogle: (role: UserRole) => Promise<User>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Firebase is loaded lazily so public pages don't ship the SDK in their initial bundle.
// Auth actions pass withAppCheck=true; the session listener starts App Check only for signed-in users.
const loadFirebase = (withAppCheck = false) => Promise.all([
  import('@/lib/firebase'),
  import('firebase/auth'),
  import('firebase/firestore'),
]).then(([{ auth, db, ensureAppCheck }, authSdk, firestore]) => {
  if (withAppCheck) ensureAppCheck();
  return { auth, db, authSdk, firestore, ensureAppCheck };
});

const SESSION_HINT_KEY = 'cp_session';
const hasSessionHint = () => {
  try { return localStorage.getItem(SESSION_HINT_KEY) === '1'; } catch { return false; }
};
const setSessionHint = (on: boolean) => {
  try {
    if (on) localStorage.setItem(SESSION_HINT_KEY, '1');
    else localStorage.removeItem(SESSION_HINT_KEY);
  } catch { /* storage unavailable */ }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    let cancelled = false;
    let idleHandle: number | undefined;

    const start = () => loadFirebase().then(({ auth, db, authSdk, firestore, ensureAppCheck }) => {
      if (cancelled) return;
      unsubscribe = authSdk.onAuthStateChanged(auth, async (fbUser) => {
        try {
          if (fbUser) {
            setSessionHint(true);
            ensureAppCheck();
            setFirebaseUser(fbUser);
            const userDoc = await firestore.getDoc(firestore.doc(db, 'users', fbUser.uid));
            if (userDoc.exists()) {
              setUser({ uid: fbUser.uid, ...userDoc.data() } as User);
            }
          } else {
            setSessionHint(false);
            setFirebaseUser(null);
            setUser(null);
          }
        } catch (error) {
          console.error('Error loading user profile:', error);
        } finally {
          setLoading(false);
        }
      });
    }).catch(error => {
      console.error('Error loading Firebase:', error);
      setLoading(false);
    });

    // Anonymous visitors (no session hint) load Firebase once the browser is idle, so the SDK
    // doesn't compete with the first paint; returning signed-in users load it immediately.
    if (hasSessionHint() || !('requestIdleCallback' in window)) start();
    else idleHandle = window.requestIdleCallback(() => start(), { timeout: 4000 });

    return () => {
      cancelled = true;
      if (idleHandle !== undefined) window.cancelIdleCallback(idleHandle);
      unsubscribe?.();
    };
  }, []);

  const login = async (email: string, password: string): Promise<User> => {
    const { auth, db, authSdk, firestore } = await loadFirebase(true);
    const userCredential = await authSdk.signInWithEmailAndPassword(auth, email, password);
    const userDoc = await firestore.getDoc(firestore.doc(db, 'users', userCredential.user.uid));

    if (!userDoc.exists()) {
      throw new Error('User data not found');
    }

    const userData = { uid: userCredential.user.uid, ...userDoc.data() } as User;
    setUser(userData);
    return userData;
  };

  const register = async (email: string, password: string, role: UserRole): Promise<User> => {
    const { auth, db, authSdk, firestore } = await loadFirebase(true);
    const userCredential = await authSdk.createUserWithEmailAndPassword(auth, email, password);

    const userData: User = { uid: userCredential.user.uid, email, role };
    await firestore.setDoc(firestore.doc(db, 'users', userCredential.user.uid), {
      ...userData,
      createdAt: firestore.serverTimestamp(),
    });
    setUser({ ...userData, createdAt: new Date() });
    return userData;
  };

  const loginWithGoogle = async (role: UserRole): Promise<User> => {
    const { auth, db, authSdk, firestore } = await loadFirebase(true);
    const provider = new authSdk.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });

    const result = await authSdk.signInWithPopup(auth, provider, authSdk.browserPopupRedirectResolver);
    const userRef = firestore.doc(db, 'users', result.user.uid);
    const userDoc = await firestore.getDoc(userRef);

    if (userDoc.exists()) {
      const userData = { uid: result.user.uid, ...userDoc.data() } as User;
      setUser(userData);
      return userData;
    }

    // New user - create document with selected role
    const userData: User = { uid: result.user.uid, email: result.user.email || '', role };
    await firestore.setDoc(userRef, { ...userData, createdAt: firestore.serverTimestamp() });
    setUser({ ...userData, createdAt: new Date() });
    return userData;
  };

  const logout = async () => {
    const { auth, authSdk } = await loadFirebase(true);
    await authSdk.signOut(auth);
    setUser(null);
    setFirebaseUser(null);
  };

  const resetPassword = async (email: string) => {
    const { auth, authSdk } = await loadFirebase(true);
    await authSdk.sendPasswordResetEmail(auth, email);
  };

  return (
    <AuthContext.Provider value={{ user, firebaseUser, loading, login, register, loginWithGoogle, logout, resetPassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}