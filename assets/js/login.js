const loginForm = document.getElementById("loginForm");
const loginSelectionCard = document.getElementById("loginSelectionCard");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const selectedRoleInput = document.getElementById("selectedRole");
const roleOptions = document.querySelectorAll("[data-role-option]");
const portalLabel = document.getElementById("portalLabel");
const formMessage = document.getElementById("formMessage");
const loginModalBackdrop = document.getElementById("loginModalBackdrop");
const loginModalShell = document.getElementById("loginModalShell");
const modalClose = document.getElementById("modalClose");
let activeRole = null;
let pendingUrlError = "";
let suggestedRole = "";

function getRoleLabel(role) {
  return role === "tutor" ? "Tutor portal" : "Student portal";
}

function setFormMessage(message, isSuccess = false) {
  formMessage.textContent = message;
  formMessage.classList.toggle("is-success", isSuccess);
}

function syncRoleSelection(activeRole) {
  roleOptions.forEach((option) => {
    option.classList.toggle("is-active", option.dataset.roleOption === activeRole);
  });
}

function setSelectedRole(role) {
  const normalizedRole = window.CampusLinkAuth.normalizeRole(role);
  activeRole = normalizedRole;
  selectedRoleInput.value = normalizedRole;
  portalLabel.textContent = getRoleLabel(normalizedRole);
  syncRoleSelection(normalizedRole);
  setFormMessage("");
  return normalizedRole;
}

function clearSelectedRole() {
  activeRole = null;
  selectedRoleInput.value = "";
  portalLabel.textContent = "";
  syncRoleSelection("");
}

function getPendingMessage(role) {
  if (pendingUrlError !== "access-denied") {
    return "";
  }

  if (!suggestedRole || suggestedRole === role) {
    return "Access denied. Please login using the correct portal.";
  }

  return "Please login using the correct portal.";
}

function openModal(role) {
  const normalizedRole = setSelectedRole(role);
  usernameInput.value = "";
  passwordInput.value = "";
  renderLoginState();

  const pendingMessage = getPendingMessage(normalizedRole);
  if (pendingMessage) {
    setFormMessage(pendingMessage);
  }

  window.requestAnimationFrame(() => usernameInput.focus());
}

function closeModal() {
  clearSelectedRole();
  renderLoginState();
  setFormMessage("");
  usernameInput.value = "";
  passwordInput.value = "";
}

function handleUrlState() {
  const params = new URLSearchParams(window.location.search);
  const requestedRole = params.get("role");
  pendingUrlError = params.get("error") || "";
  suggestedRole = requestedRole ? window.CampusLinkAuth.normalizeRole(requestedRole) : "";
  clearSelectedRole();
}

function renderLoginState() {
  const roleSelected = Boolean(activeRole);

  loginModalBackdrop.hidden = !roleSelected;
  loginModalShell.hidden = !roleSelected;
  loginSelectionCard.classList.toggle("is-hidden", roleSelected);
  document.body.classList.toggle("modal-open", roleSelected);
}

function login() {
  const username = usernameInput.value.trim();
  const password = passwordInput.value;
  const selectedRole = selectedRoleInput.value;

  if (!selectedRole) {
    setFormMessage("Please choose a portal to continue.");
    return;
  }

  const result = window.CampusLinkAuth.login(selectedRole, username, password);

  if (!result.ok) {
    setFormMessage(result.code === "wrong_role" ? "Please login using the correct portal." : result.message);
    return;
  }

  setFormMessage("Login successful. Redirecting...", true);
  window.location.href = window.CampusLinkAuth.getDashboardRoute(result.user.role);
}

roleOptions.forEach((option) => {
  option.addEventListener("click", () => {
    console.log(option.dataset.roleOption === "tutor" ? "Tutor clicked" : "Student clicked");
    openModal(option.dataset.roleOption);
  });
});

modalClose.addEventListener("click", closeModal);
loginModalBackdrop.addEventListener("click", closeModal);

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !loginModalShell.hidden) {
    closeModal();
  }
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  login();
});

handleUrlState();
renderLoginState();
