// Keeps one group of settings the same as the copy in the HiAccount.
// Works the same as useAccountCopy.js in HiOSMobile: the account wins when the
// page opens or sync is turned on. Nothing is saved until the account has been
// read, so a failed load can't replace someone's settings.
import { useEffect, useRef, useState } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore/lite";
import { db } from "./firebase";

// Only the settings we know about, of the right type
export const pickKnown = (value, saved) =>
  Object.fromEntries(
    Object.entries(value).map(([name, now]) => [
      name,
      typeof saved?.[name] === typeof now ? saved[name] : now,
    ]),
  );

// `read` finds the settings in the account's data, and `apply` uses them
export function useAccountCopy({ uid, on, field, value, read, apply }) {
  const [loadedFor, setLoadedFor] = useState(null);
  const inAccount = useRef("");
  const latest = useRef({});
  useEffect(() => {
    latest.current = { value, read, apply };
  });

  useEffect(() => {
    if (!uid || !on) return;
    let current = true;
    getDoc(doc(db, "users", uid))
      .then((snap) => {
        if (!current) return;
        const saved = latest.current.read(snap.data() ?? {});
        inAccount.current = "";
        if (saved) {
          const next = pickKnown(latest.current.value, saved);
          inAccount.current = JSON.stringify(next);
          latest.current.apply(next);
        }
        setLoadedFor(uid);
      })
      .catch((err) => console.error(`Couldn't load ${field}:`, err));
    return () => {
      current = false;
      setLoadedFor(null);
    };
  }, [uid, on, field]);

  // Waits until changes have settled, such as dragging a slider
  const json = JSON.stringify(value);
  useEffect(() => {
    if (!uid || !on || loadedFor !== uid || json === inAccount.current) return;
    const timer = setTimeout(() => {
      inAccount.current = json;
      setDoc(doc(db, "users", uid), { [field]: JSON.parse(json) }, { merge: true }).catch(
        (err) => console.error(`Couldn't save ${field}:`, err),
      );
    }, 500);
    return () => clearTimeout(timer);
  }, [uid, on, loadedFor, field, json]);
}
