// HiAccounts: who's logged in, and everything they can do.
// Works the same as AuthContext.jsx in HiOSMobile
import { createContext, useContext, useEffect, useState } from "react";
import { deleteField, doc, getDoc, setDoc } from "firebase/firestore/lite";
import {
  EmailAuthProvider,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  deleteUser,
  onAuthStateChanged,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updatePassword,
  updateProfile,
} from "firebase/auth";
import { auth, db } from "./firebase";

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

// Google accounts don't have a password here
const hasPassword = (user) =>
  user.providerData.some((provider) => provider.providerId === "password");

// Firebase needs to know it's really them before the big changes
const confirmItsYou = (password) =>
  hasPassword(auth.currentUser)
    ? reauthenticateWithCredential(
        auth.currentUser,
        EmailAuthProvider.credential(auth.currentUser.email, password),
      )
    : reauthenticateWithPopup(auth.currentUser, new GoogleAuthProvider());

async function changePassword(oldPassword, newPassword) {
  await confirmItsYou(oldPassword);
  await updatePassword(auth.currentUser, newPassword);
}

async function deleteAccount(password) {
  await confirmItsYou(password);
  await deleteUser(auth.currentUser);
}

// A picture they've added is kept in their account's data, the same as the app.
// Without one, use their Google picture at a bigger size
const googlePicture = (user) => user?.photoURL?.replace("=s96-c", "=s200-c");

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [ownPicture, setOwnPicture] = useState("");
  const [, setRefreshes] = useState(0);

  useEffect(
    () =>
      onAuthStateChanged(auth, (user) => {
        setCurrentUser(user);
        setLoading(false);
      }),
    [],
  );

  useEffect(() => {
    if (!currentUser) return;
    let current = true;
    getDoc(doc(db, "users", currentUser.uid))
      .then((snap) => current && setOwnPicture(snap.data()?.photoString ?? ""))
      .catch((err) => console.error("Couldn't load the picture:", err));
    return () => {
      current = false;
      setOwnPicture("");
    };
  }, [currentUser]);

  // Leave it empty to remove the picture
  async function changePicture(picture) {
    await setDoc(
      doc(db, "users", currentUser.uid),
      { photoString: picture || deleteField() },
      { merge: true },
    );
    setOwnPicture(picture);
  }

  async function changeName(name) {
    await updateProfile(auth.currentUser, { displayName: name });
    setRefreshes((count) => count + 1);
  }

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
        picture: ownPicture || googlePicture(currentUser),
        hasOwnPicture: !!ownPicture,
        hasPassword: !!currentUser && hasPassword(currentUser),
        changePicture,
        changeName,
        changePassword,
        deleteAccount,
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
