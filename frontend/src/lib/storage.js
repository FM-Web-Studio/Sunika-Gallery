const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    return;
  }
};

export const readPrefs = () => read('sunika.prefs', {});
export const writePrefs = (patch) => write('sunika.prefs', { ...readPrefs(), ...patch });

export const cooldownLeft = (key, ms) => Math.max(0, (Number(read(`sunika.sent.${key}`, 0)) || 0) + ms - Date.now());
export const markSent = (key) => write(`sunika.sent.${key}`, Date.now());

// Remembers that this browser last held an admin session, so /admin can wait for sign-in instead of flashing the 404.
export const hadAdminSession = () => read('sunika.admin', false) === true;
export const rememberAdminSession = (on) => {
  try {
    if (on) localStorage.setItem('sunika.admin', 'true');
    else localStorage.removeItem('sunika.admin');
  } catch {
    return;
  }
};
