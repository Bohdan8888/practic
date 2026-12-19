import { getUser } from "./storage.js";
import { showDashBoard, showRegistration, initNavigation } from "./navigation.js";
import { initRegistration } from "./registration.js";

initRegistration();
initNavigation()
const currentUser = getUser();

if (currentUser) {
  showDashBoard(currentUser.username);
} else {
  showRegistration();
}
