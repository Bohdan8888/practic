///////////////////////ERROR MESSAGE////////////////////////
const usernameError = document.querySelector(".username-error");
const emailError = document.querySelector(".email-error");
const passwordError = document.querySelector(".password-error");
const confirmError = document.querySelector(".confirm-error");
const paymentError = document.querySelector(".payment-error");
const agreementError = document.querySelector(".agreement-error");
///////////////////////////STYLE ERROR INPUT/////////////////////////
const styleErrorUser = document.querySelector("#username");
const styleErrorEmail = document.querySelector("#email");
const styleErrorpassword = document.querySelector("#password");
const styleErrorConfirmPassword = document.querySelector("#confirm-password");
const styleErrorPayment = document.querySelector(".payment-options");
const styleErrorAgrement = document.querySelector(".agreement-label");




////////////////////////FUNCTION VALID USERS//////////////////
export const validUsersError = (obj) => {
  let isValid = true;
  if (obj.username.length < 3) {
    usernameError.textContent = "Username must be at least 3 characters long!";
    styleErrorUser.classList.add("invalid");
    isValid = false;
  } else {
    usernameError.textContent = "";
    styleErrorUser.classList.remove("invalid");
  }
  if (obj.password.length < 8) {
    passwordError.textContent = "Password must be at least 8 characters long!";
    styleErrorpassword.classList.add("invalid");
    isValid = false;
  } else {
    passwordError.textContent = "";
    styleErrorpassword.classList.remove("invalid");
  }
  if (obj.confirmPassword !== obj.password || obj.confirmPassword === "") {
    confirmError.textContent = "Passwords do not match.";
    styleErrorConfirmPassword.classList.add("invalid");
    isValid = false;
  } else {
    confirmError.textContent = "";
    styleErrorConfirmPassword.classList.remove("invalid");
  }
  if (obj.payment === undefined) {
    paymentError.textContent = "Please select a payment method!";
    styleErrorPayment.classList.add("invalid");
    isValid = false;
  } else {
    paymentError.textContent = "";
    styleErrorPayment.classList.remove("invalid");
  }
  if (obj.agreement === false) {
    agreementError.textContent = "Please accept the terms and conditions!";
    styleErrorAgrement.classList.add("invalid");
    isValid = false;
  } else {
    agreementError.textContent = "";
    styleErrorAgrement.classList.remove("invalid");
  }
  if (!validEmail(obj.email)) {
    emailError.textContent = "Please enter a valid email address!";
    styleErrorEmail.classList.add("invalid");
    isValid = false;
  } else {
    emailError.textContent = "";
    styleErrorEmail.classList.remove("invalid");
  }
  return isValid;
};

///////////////////////////FUNCTION VALID EMAIL//////////////////
const validEmail = (email) => {
  const splitEmail = email.split("@");
  if (splitEmail.length !== 2 || splitEmail[0] === "" || splitEmail[1] === "") {
    return false;
  }
  const slitPoint = splitEmail[1].split(".");
  if (slitPoint.length < 2 || slitPoint.includes("")) return false;
  if (email.includes(" ")) return false;
  return true;
};
