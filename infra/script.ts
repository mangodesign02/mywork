import { demoEmail, validateLogin } from "./auth";
function getElement<T extends Element>(selector: string, elementType: new () => T): T {
  const element = document.querySelector(selector);

  if (!(element instanceof elementType)) {
    throw new Error(`Не найден нужный элемент: ${selector}`);
  }

  return element;
}

const form = getElement("#login-form", HTMLFormElement);
const email = getElement("#email", HTMLInputElement);
const password = getElement("#password", HTMLInputElement);
const remember = getElement("#remember", HTMLInputElement);
const message = getElement("#form-message", HTMLParagraphElement);

const sessionKey = "studio-demo-session";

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

function handleSubmit(event: SubmitEvent) {
  event.preventDefault();

  const error = validateLogin(
    { email: email.value, password: password.value },
    email.validity.typeMismatch,
  );

  if (error) {
    message.textContent = error.message;
    if (error.field === "email") email.focus();
    if (error.field === "password") password.focus();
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
    // Если хранилище недоступно, форма работает без сохранённой сессии.
  }
}

form.addEventListener("submit", handleSubmit);
form.noValidate = true;
restoreSession();

const socialButtons = form.querySelectorAll<HTMLButtonElement>("button[data-provider]");

socialButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const provider = button.dataset.provider;
    if (!provider) return;
    message.textContent = `Вход через ${provider} показан в демонстрационном режиме.`;
  });
});
