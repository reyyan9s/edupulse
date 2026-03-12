import React, { createContext, useContext, useState, useEffect } from 'react';
import { isMockMode } from '../lib/firebaseClient';
import { mockUsers, adminEmails } from '../data/mockData';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // ─── Restore session on mount ──────────────────────────────────
  useEffect(() => {
    if (isMockMode) {
      const stored = localStorage.getItem('edupulse_mock_user');
      if (stored) {
        const parsed = JSON.parse(stored);
        setUser(parsed);
        setProfile(parsed);
      }
      setLoading(false);
      return;
    }

    // TODO: Firebase Auth session listener
    // import { onAuthStateChanged } from 'firebase/auth';
    // import { auth } from '../lib/firebaseClient';
    // const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
    //   if (firebaseUser) {
    //     setUser(firebaseUser);
    //     await fetchProfile(firebaseUser.uid);
    //   } else {
    //     setUser(null);
    //     setProfile(null);
    //   }
    //   setLoading(false);
    // });
    // return () => unsubscribe();

    setLoading(false);
  }, []);

  async function fetchProfile(userId) {
    // TODO: Fetch from Firebase Firestore
    // import { doc, getDoc } from 'firebase/firestore';
    // import { db } from '../lib/firebaseClient';
    // const docSnap = await getDoc(doc(db, 'profiles', userId));
    // if (docSnap.exists()) setProfile(docSnap.data());
  }

  // ─── Check Admin Email Whitelist ─────────────────────────────────
  async function checkAdminEmail(email) {
    if (isMockMode) {
      return adminEmails.some(e => e.email.toLowerCase() === email.toLowerCase());
    }
    // TODO: Query Firebase Firestore admin_emails collection
    // import { collection, query, where, getDocs } from 'firebase/firestore';
    // import { db } from '../lib/firebaseClient';
    // const q = query(collection(db, 'admin_emails'), where('email', '==', email.toLowerCase()));
    // const snapshot = await getDocs(q);
    // return !snapshot.empty;
    return false;
  }

  // ─── Sign Up ───────────────────────────────────────────────────
  async function signUp(email, password, name, role, institution) {
    if (isMockMode) {
      const mockUser = { id: 'mock-' + Date.now(), email, name, role, institution };
      localStorage.setItem('edupulse_mock_user', JSON.stringify(mockUser));
      setUser(mockUser);
      setProfile(mockUser);
      return { error: null };
    }

    // TODO: Firebase Auth signup
    // import { createUserWithEmailAndPassword } from 'firebase/auth';
    // import { doc, setDoc } from 'firebase/firestore';
    // import { auth, db } from '../lib/firebaseClient';
    // try {
    //   const cred = await createUserWithEmailAndPassword(auth, email, password);
    //   await setDoc(doc(db, 'profiles', cred.user.uid), { name, role, institution, email, created_at: new Date() });
    //   setUser(cred.user);
    //   setProfile({ id: cred.user.uid, name, role, institution });
    //   return { error: null };
    // } catch (err) {
    //   return { error: err };
    // }

    return { error: { message: 'Firebase not configured yet.' } };
  }

  // ─── Sign In ───────────────────────────────────────────────────
  async function signIn(email, password) {
    if (isMockMode) {
      const found = Object.values(mockUsers).find(u => u.email === email);
      const mockUser = found || { id: 'mock-' + Date.now(), email, name: email.split('@')[0], role: 'student', institution: 'Demo University' };
      localStorage.setItem('edupulse_mock_user', JSON.stringify(mockUser));
      setUser(mockUser);
      setProfile(mockUser);
      return { error: null };
    }

    // TODO: Firebase Auth sign in
    // import { signInWithEmailAndPassword } from 'firebase/auth';
    // import { auth } from '../lib/firebaseClient';
    // try {
    //   const cred = await signInWithEmailAndPassword(auth, email, password);
    //   setUser(cred.user);
    //   await fetchProfile(cred.user.uid);
    //   return { error: null };
    // } catch (err) {
    //   return { error: err };
    // }

    return { error: { message: 'Firebase not configured yet.' } };
  }

  // ─── Sign Out ──────────────────────────────────────────────────
  async function signOut() {
    if (isMockMode) {
      localStorage.removeItem('edupulse_mock_user');
      setUser(null);
      setProfile(null);
      return;
    }
    // TODO: Firebase Auth sign out
    // import { signOut as firebaseSignOut } from 'firebase/auth';
    // import { auth } from '../lib/firebaseClient';
    // await firebaseSignOut(auth);
    setUser(null);
    setProfile(null);
  }

  const value = { user, profile, loading, signUp, signIn, signOut, checkAdminEmail, isMockMode };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
