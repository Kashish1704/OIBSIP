const KEY = "task4_accounts";
const SESSION = "task4_session";

const getUsers = () => {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); }
  catch { return []; }
};
const msg = (id, text) => {
  const element = document.getElementById(id);
  if (element) element.textContent = text;
};
async function hashPassword(password, salt) {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error("Please run this project using VS Code Live Server (localhost) or HTTPS.");
  }
  const data = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await window.crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest)).map(byte => byte.toString(16).padStart(2, "0")).join("");
}
function createSalt() {
  return Array.from(window.crypto.getRandomValues(new Uint8Array(16)))
    .map(byte => byte.toString(16).padStart(2, "0")).join("");
}

document.querySelectorAll("[data-show]").forEach(button => {
  button.addEventListener("click", () => {
    const field = document.getElementById(button.dataset.show);
    if (!field) return;
    field.type = field.type === "password" ? "text" : "password";
    button.textContent = field.type === "password" ? "Show" : "Hide";
  });
});

const passwordInput = document.getElementById("pw");
if (passwordInput) {
  passwordInput.addEventListener("input", () => {
    const value = passwordInput.value;
    const lengthRule = document.getElementById("r1");
    const numberRule = document.getElementById("r2");
    if (lengthRule) lengthRule.textContent = `${value.length >= 8 ? "✓" : "○"} 8+ characters`;
    if (numberRule) numberRule.textContent = `${/\d/.test(value) ? "✓" : "○"} At least one number`;
  });
}

const registerForm = document.getElementById("register");
if (registerForm) {
  registerForm.addEventListener("submit", async event => {
    event.preventDefault();
    msg("regmsg", "");
    const username = document.getElementById("name").value.trim();
    const emailAddress = document.getElementById("email").value.trim().toLowerCase();
    const password = passwordInput.value;
    const confirmPassword = document.getElementById("confirm").value;

    if (!username || !emailAddress || !password || !confirmPassword) return msg("regmsg", "Fill in every field.");
    if (username.length < 3) return msg("regmsg", "Username needs at least 3 characters.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress)) return msg("regmsg", "Enter a valid email.");
    if (password.length < 8 || !/\d/.test(password)) return msg("regmsg", "Password needs 8+ characters and one number.");
    if (password !== confirmPassword) return msg("regmsg", "Passwords do not match.");

    const accounts = getUsers();
    if (accounts.some(account => account.username.toLowerCase() === username.toLowerCase() || account.email === emailAddress)) {
      return msg("regmsg", "Username or email already registered.");
    }
    try {
      const salt = createSalt();
      const passwordHash = await hashPassword(password, salt);
      accounts.push({ username, email: emailAddress, salt, passwordHash });
      localStorage.setItem(KEY, JSON.stringify(accounts));
      window.location.href = "index.html?created=1";
    } catch (error) {
      msg("regmsg", error.message || "Could not create account. Please try again.");
    }
  });
}

const loginForm = document.getElementById("login");
if (loginForm) {
  if (new URLSearchParams(window.location.search).has("created")) msg("loginmsg", "Account created. Sign in now.");
  loginForm.addEventListener("submit", async event => {
    event.preventDefault();
    msg("loginmsg", "");
    const identity = document.getElementById("identity").value.trim().toLowerCase();
    const password = document.getElementById("loginpw").value;
    if (!identity || !password) return msg("loginmsg", "Enter both fields.");

    const account = getUsers().find(item => item.username.toLowerCase() === identity || item.email === identity);
    if (!account) return msg("loginmsg", "Invalid username/email or password.");
    try {
      const enteredHash = await hashPassword(password, account.salt);
      if (enteredHash !== account.passwordHash) return msg("loginmsg", "Invalid username/email or password.");
      sessionStorage.setItem(SESSION, JSON.stringify({ username: account.username }));
      window.location.href = "dashboard.html";
    } catch (error) {
      msg("loginmsg", error.message || "Unable to sign in. Please try again.");
    }
  });
}

const welcomeElement = document.getElementById("welcome");
if (welcomeElement) {
  let session = null;
  try { session = JSON.parse(sessionStorage.getItem(SESSION) || "null"); } catch { session = null; }
  if (!session || !session.username) {
    window.location.replace("index.html");
  } else {
    welcomeElement.textContent = session.username;
    const todayElement = document.getElementById("today");
    if (todayElement) todayElement.textContent = new Intl.DateTimeFormat(undefined, {
      weekday: "long", month: "long", day: "numeric"
    }).format(new Date());
  }
}

const logoutButton = document.getElementById("logout");
if (logoutButton) {
  logoutButton.addEventListener("click", () => {
    sessionStorage.removeItem(SESSION);
    window.location.replace("index.html");
  });
}
