import { useSyncExternalStore } from 'react';
import { onAuthChange, isAdminEmail } from '../firebase/auth';
import { rememberAdminSession } from '../lib/storage';

// Same test as isAdmin() in firestore.rules: a verified email on the admin list.
export const isAdminUser = (user) => !!user && !user.isAnonymous && !!user.emailVerified && isAdminEmail(user.email);

// One shared auth listener, so every part of the app agrees on who is signed in at the same moment.
let current;
let stop = null;
const listeners = new Set();

const subscribe = (listener) => {
  listeners.add(listener);
  if (!stop) {
    stop = onAuthChange((user) => {
      current = user;
      rememberAdminSession(isAdminUser(user));
      listeners.forEach((l) => l());
    });
  }
  return () => listeners.delete(listener);
};

export const useAuth = () => {
  const user = useSyncExternalStore(subscribe, () => current, () => undefined);
  const account = user && !user.isAnonymous ? user : null;

  return {
    user: account,
    loading: user === undefined,
    isAdmin: isAdminUser(account),
  };
};
