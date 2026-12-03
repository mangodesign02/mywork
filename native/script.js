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

function showConfetti() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  form.querySelector(".confetti")?.remove();

  const confetti = document.createElement("span");
  confetti.className = "confetti";
  confetti.textContent = "✦ ✧ ✦ ✧ ✦";
  confetti.setAttribute("aria-hidden", "true");

  confetti.addEventListener("animationend", () => confetti.remove(), {
    once: true,
  });

  form.append(confetti);
}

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
  showConfetti();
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

const socialButtons = form.querySelectorAll("[data-provider]");

socialButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const provider = button.dataset.provider;
    message.textContent = `Вход через ${provider} показан в демонстрационном режиме.`;
  });
});