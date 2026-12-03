const form = document.querySelector("#login-form");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const remember = document.querySelector("#remember");
const message = document.querySelector("#form-message");

const demoEmail = "demo@example.com";
const demoPassword = "demo1234";
const sessionKey = "studio-demo-session";

const isDemoAccount = (address, enteredPassword) =>
  address === demoEmail && enteredPassword === demoPassword;

function handleSubmit(event) {
  event.preventDefault();

  const address = email.value.trim();

  if (address === "") {
    message.textContent = "Введите электронную почту.";
    email.focus();
    return;
  }

  if (email.validity.typeMismatch) {
    message.textContent = "Укажите почту в формате name@example.com.";
    email.focus();
    return;
  }

  if (password.value.length < 8) {
    message.textContent = "Пароль должен содержать хотя бы 8 символов.";
    password.focus();
    return;
  }

  if (!isDemoAccount(address, password.value)) {
    message.textContent = "Почта или пароль не совпадают с учебной парой.";
    return;
  }

  password.value = "";
  message.textContent = "Учебный вход выполнен.";

  try {
    if (remember.checked) {
      localStorage.setItem(sessionKey, demoEmail);
    } else {
      localStorage.removeItem(sessionKey);
    }
  } catch {
    message.textContent = "Учебный вход выполнен. Хранилище браузера недоступно.";
  }
}

function restoreSession() {
  try {
    if (localStorage.getItem(sessionKey) === demoEmail) {
      email.value = demoEmail;
      remember.checked = true;
      message.textContent = "Учебная сессия восстановлена.";
    }
  } catch {
  }
}

form.addEventListener("submit", handleSubmit);
form.noValidate = true;
restoreSession();