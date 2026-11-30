import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../components/Toast';
import { signInWithGoogle, signOutUser } from '../firebase/auth';
import { createTapCounter } from '../lib/secretTaps';
import { isAdminUser, useAuth } from './useAuth';

const QUIET = ['auth/popup-closed-by-user', 'auth/cancelled-popup-request'];

// The only way into the admin: five quick taps on the footer copyright line. Not security,
// firestore.rules is what keeps everyone else out; this only keeps the door out of sight.
export const useSecretAdminEntry = () => {
  const { isAdmin } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const [tap] = useState(() => createTapCounter(5, 3000));
  const [goAdmin, setGoAdmin] = useState(false);

  // Wait until the app itself knows this is an admin, so /admin opens the panel and not the 404.
  useEffect(() => {
    if (goAdmin && isAdmin) { setGoAdmin(false); navigate('/admin'); }
  }, [goAdmin, isAdmin, navigate]);

  return async () => {
    if (!tap()) return;
    if (isAdmin) { navigate('/admin'); return; }
    try {
      const { user } = await signInWithGoogle();
      if (isAdminUser(user)) {
        setGoAdmin(true);
      } else {
        await signOutUser();
        notify('info', 'That account cannot open this.');
      }
    } catch (e) {
      if (!QUIET.includes(e?.code)) notify('error', 'Sign-in did not work. Please try again.');
    }
  };
};
