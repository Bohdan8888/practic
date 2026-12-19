const STORAGE_KEY = "current-user";
////////////////////FUNCTION SAVE USER///////////////////
export const saveUser = (user) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
};
/////////////////////FUNCTION GET USER///////////////////////
export const getUser = () => {
  try {
    const getValue = localStorage.getItem(STORAGE_KEY);
    return JSON.parse(getValue);
  } catch (error) {
    console.error(error.name, error.message);
    return null;
  }
};
//////////////////////////////////FUNCTION REMOVE USER///////////////////
export const removeUser = () => {
  localStorage.removeItem(STORAGE_KEY);
};