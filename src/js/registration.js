import{showDashBoard, showRegistration} from "./navigation.js"
import { saveUser, removeUser } from "./storage.js";
import { validUsersError } from "./validation.js";
const form = document.querySelector(".registration-form");
const logoutBtn = document.querySelector(".logout-btn");

////////////////////FUNCTION FORMDATA//////////////////

const formSubmit = (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  data.username = data.username.trim();
  data.email = data.email.toLowerCase().trim();
  data.agreement = Boolean(data.agreement);
  const isValid = validUsersError(data);
  if (isValid) {
    const user = {
      username: data.username,
      email: data.email,
      payment: data.payment,
    };

    saveUser(user);
    showDashBoard(user.username);
    event.currentTarget.reset();
  }
};

////////////////////////FUNCTION LOGOUT///////////////////////////////////

const logOut = () => {
  removeUser();
  showRegistration();
};


export const initRegistration = () => {
form.addEventListener("submit", formSubmit);
logoutBtn.addEventListener("click", logOut);
}