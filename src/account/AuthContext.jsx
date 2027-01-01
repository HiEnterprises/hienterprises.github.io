// HiAccounts: who's logged in, and everything they can do.
// Works the same as AuthContext.jsx in HiOSMobile
import { createContext, useContext, useEffect, useState } from "react";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "./firebase";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

const login = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);

const loginWithGoogle = () => signInWithPopup(auth, new GoogleAuthProvider());

async function signup(email, password, name) {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(user, { displayName: name });
  await sendEmailVerification(user);
}

const resendVerification = () => sendEmailVerification(auth.currentUser);
const resetPassword = (email) => sendPasswordResetEmail(auth, email);
const logout = () => signOut(auth);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [, setRefreshes] = useState(0);

  useEffect(
    () =>
      onAuthStateChanged(auth, (user) => {
        setCurrentUser(user);
        setLoading(false);
      }),
    [],
  );

  // Firebase updates the same user object in place, so React has to be told
  async function refreshUser() {
    await auth.currentUser.reload();
    const verified = auth.currentUser.emailVerified;
    if (verified) await auth.currentUser.getIdToken(true);
    setRefreshes((count) => count + 1);
    return verified;
  }

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        loading,
        login,
        loginWithGoogle,
        signup,
        logout,
        refreshUser,
        resendVerification,
        resetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
