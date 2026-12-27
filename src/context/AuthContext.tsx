import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  type Timestamp,
} from 'firebase/firestore';
import {
  auth,
  BOOTSTRAPPED_CREATOR_EMAIL,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';

export type AccessRole = 'creator' | 'admin';

export interface RoleAssignmentRecord {
  email: string;
  role: AccessRole;
  label: string;
  grantedByUid: string;
  createdAt: string;
  isBootstrapped?: boolean;
}

const EMAIL_PATTERN = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
const MAX_EMAIL_LEN = 254;
const MAX_LABEL_LEN = 80;

interface AuthContextType {
  authReady: boolean;
  roleLoading: boolean;
  user: User | null;
  role: AccessRole | null;
  isCreator: boolean;
  isAdmin: boolean;
  isAuthorized: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  clearAuthError: () => void;
  listRoleAssignments: () => Promise<RoleAssignmentRecord[]>;
  grantAdminRole: (rawEmail: string, rawLabel?: string) => Promise<void>;
  revokeAdminRole: (rawEmail: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function formatTimestamp(ts: unknown): string {
  if (ts && typeof ts === 'object' && 'toDate' in ts && typeof (ts as Timestamp).toDate === 'function') {
    return (ts as Timestamp).toDate().toISOString();
  }
  return '';
}

function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authReady, setAuthReady] = useState(false);
  const [roleLoading, setRoleLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<AccessRole | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  const resolveUserRole = useCallback(async (firebaseUser: User | null) => {
    if (!firebaseUser || !firebaseUser.email || !firebaseUser.emailVerified) {
      setRole(null);
      setRoleLoading(false);
      return;
    }

    const email = normalizeEmail(firebaseUser.email);
    if (email === BOOTSTRAPPED_CREATOR_EMAIL) {
      setRole('creator');
      setRoleLoading(false);
      return;
    }

    setRoleLoading(true);
    const rolePath = `roles/${email}`;
    try {
      const snap = await getDoc(doc(db, 'roles', email));
      if (snap.exists()) {
        const data = snap.data();
        if (data.role === 'creator' || data.role === 'admin') {
          setRole(data.role);
        } else {
          setRole(null);
        }
      } else {
        setRole(null);
      }
    } catch (err) {
      // Non-authorized users or transient permission denials simply have no admin role.
      console.error('Role verification failed:', err);
      setRole(null);
    } finally {
      setRoleLoading(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      void resolveUserRole(nextUser);
    });
    return unsubscribe;
  }, [resolveUserRole]);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const code = error && typeof error === 'object' && 'code' in error ? String((error as { code: unknown }).code) : '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        return;
      }
      if (code === 'auth/unauthorized-domain') {
        setAuthError('This domain is not yet authorized for Google Sign-In in your Firebase project settings.');
        return;
      }
      setAuthError('Sign-in could not be completed. Please try again.');
    }
  }, []);

  const signOutUser = useCallback(async () => {
    setAuthError(null);
    await signOut(auth);
    setRole(null);
  }, []);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  const listRoleAssignments = useCallback(async (): Promise<RoleAssignmentRecord[]> => {
    if (!auth.currentUser) return [];
    const path = 'roles';
    try {
      const snap = await getDocs(query(collection(db, path), limit(50)));
      const records: RoleAssignmentRecord[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          email: String(data.email || d.id),
          role: data.role === 'creator' ? 'creator' : 'admin',
          label: typeof data.label === 'string' ? data.label : '',
          grantedByUid: String(data.grantedByUid || ''),
          createdAt: formatTimestamp(data.createdAt),
          isBootstrapped: d.id === BOOTSTRAPPED_CREATOR_EMAIL,
        };
      });

      // Ensure the bootstrapped creator is always visible in the table even before a role doc is created.
      if (!records.some((r) => r.email === BOOTSTRAPPED_CREATOR_EMAIL)) {
        records.unshift({
          email: BOOTSTRAPPED_CREATOR_EMAIL,
          role: 'creator',
          label: 'Storefront Creator',
          grantedByUid: 'system',
          createdAt: '',
          isBootstrapped: true,
        });
      }

      return records.sort((a, b) => {
        if (a.role !== b.role) return a.role === 'creator' ? -1 : 1;
        return a.email.localeCompare(b.email);
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  }, []);

  const grantAdminRole = useCallback(async (rawEmail: string, rawLabel = '') => {
    if (!auth.currentUser) {
      throw new Error('You must be signed in as the creator to add administrators.');
    }
    const email = normalizeEmail(rawEmail);
    if (!email || email.length > MAX_EMAIL_LEN || !EMAIL_PATTERN.test(email)) {
      throw new Error('Enter a valid email address.');
    }
    if (email === BOOTSTRAPPED_CREATOR_EMAIL) {
      throw new Error('This account already holds the creator role.');
    }
    const label = rawLabel.trim().slice(0, MAX_LABEL_LEN);
    const path = `roles/${email}`;
    try {
      const ref = doc(db, 'roles', email);
      const existingSnap = await getDoc(ref);
      const payload: Record<string, unknown> = {
        email,
        role: 'admin',
        label,
        grantedByUid: auth.currentUser.uid,
        updatedAt: serverTimestamp(),
      };
      if (!existingSnap.exists()) {
        payload.createdAt = serverTimestamp();
        await setDoc(ref, payload);
      } else {
        await setDoc(ref, { ...payload, createdAt: existingSnap.data().createdAt });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  }, []);

  const revokeAdminRole = useCallback(async (rawEmail: string) => {
    const email = normalizeEmail(rawEmail);
    if (!email || email === BOOTSTRAPPED_CREATOR_EMAIL) {
      throw new Error('The creator account cannot be removed.');
    }
    const path = `roles/${email}`;
    try {
      await deleteDoc(doc(db, 'roles', email));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  }, []);

  const isCreator = role === 'creator';
  const isAdmin = role === 'creator' || role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        authReady,
        roleLoading,
        user,
        role,
        isCreator,
        isAdmin,
        isAuthorized: isAdmin,
        authError,
        signInWithGoogle,
        signOutUser,
        clearAuthError,
        listRoleAssignments,
        grantAdminRole,
        revokeAdminRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
};
