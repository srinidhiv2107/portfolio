// localStorage can throw (private browsing, blocked storage). Not remembering is fine.
export const readStored = (key) => {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};

export const writeStored = (key, value) => {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // storage unavailable: the choice is simply not remembered
  }
};
