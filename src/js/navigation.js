const registration = document.querySelector(".registration");
const dashboard = document.querySelector(".dashboard");
const userName = document.querySelector(".user-name");
const menu = document.querySelector(".menu");
const accountPages = document.querySelectorAll(".account-page");
const backBtns = document.querySelectorAll(".back-btn");


////////////////////////////FUNCTION SHOW DASHBOARD////////////////////////////

export  const showDashBoard = (username) => {
  registration.classList.add("hidden");
  dashboard.classList.remove("hidden");
  userName.textContent = username;
};
export const showRegistration = () => {
    dashboard.classList.add("hidden");
  registration.classList.remove("hidden");
  userName.textContent = "";
};

const handleMenuClick = (event) => {
const eventClick = event.target.closest("button")
if (!eventClick) return
const dataPage = eventClick.dataset.page
console.log(dataPage);
showPage(dataPage)
}; 
 export const initNavigation = () => {
menu.addEventListener("click", handleMenuClick)
backBtns.forEach((btn)=>{
  btn.addEventListener("click", handleBackClick)
})
 };

 const showPage = (pageId) => {
  const findId = document.getElementById(pageId)
  if (findId) {
    dashboard.classList.add("hidden");
    findId.classList.remove("hidden")
  }

 };
const handleBackClick = () => {
  accountPages.forEach((page)=>{
    page.classList.add("hidden")
  })
  dashboard.classList.remove("hidden")
};

