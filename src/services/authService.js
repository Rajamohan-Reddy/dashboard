const ACCOUNT_KEY = "tech-constraints-account";
const AUTH_KEY = "tech-constraints-auth";

const getStored = (key) => {
  const value = localStorage.getItem(key);
  return value ? JSON.parse(value) : null;
};

const setStored = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const emitAuthEvent = (payload) => {
  window.dispatchEvent(
    new CustomEvent("authChanged", {
      detail: payload,
    })
  );
};

export const getStoredAccount = () => getStored(ACCOUNT_KEY);

export const getAuthUser = () => getStored(AUTH_KEY);

export const setAuthUser = (user) => {
  if (!user) {
    localStorage.removeItem(AUTH_KEY);
    emitAuthEvent(null);
    return null;
  }
  setStored(AUTH_KEY, user);
  emitAuthEvent(user);
  return user;
};

export const registerUser = ({ name, email, password }) => {
  const existing = getStoredAccount();

  if (existing && existing.email === email) {
    throw new Error("An account with this email already exists.");
  }

  const account = {
    name,
    email,
    password,
  };

  setStored(ACCOUNT_KEY, account);
  return account;
};

export const loginUser = ({ email, password }) => {
  const account = getStoredAccount();

  if (!account || account.email !== email || account.password !== password) {
    throw new Error("Invalid credentials.");
  }

  const authUser = {
    name: account.name,
    email: account.email,
  };

  setStored(AUTH_KEY, authUser);
  emitAuthEvent(authUser);
  return authUser;
};

export const logoutUser = () => {
  localStorage.removeItem(AUTH_KEY);
  emitAuthEvent(null);
};

export const updateAuthUser = (updates) => {
  const user = getAuthUser();
  if (!user) return null;

  const next = {
    ...user,
    ...updates,
  };

  setStored(AUTH_KEY, next);
  emitAuthEvent(next);
  return next;
};

export const updateAccount = (updates) => {
  const account = getStoredAccount();
  if (!account) return null;

  const next = {
    ...account,
    ...updates,
  };

  setStored(ACCOUNT_KEY, next);
  return next;
};
