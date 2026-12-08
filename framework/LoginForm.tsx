import { useState, type SubmitEvent } from "react";
import { demoEmail, validateLogin } from "./auth";

const sessionKey = "studio-demo-session";

function hasSavedSession(): boolean {
  try {
    return localStorage.getItem(sessionKey) === demoEmail;
  } catch {
    return false;
  }
}

type LoginFieldProps = {
  id: "email" | "password";
  label: string;
  defaultValue?: string;
};

function LoginField({ id, label, defaultValue }: LoginFieldProps) {
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={id}
        type={id}
        autoComplete={id === "email" ? "username" : "current-password"}
        defaultValue={defaultValue}
        required
      />
    </>
  );
}

type SocialButtonProps = {
  provider: string;
  onSelect: (provider: string) => void;
};

function SocialButton({ provider, onSelect }: SocialButtonProps) {
  return (
    <button type="button" data-provider={provider} onClick={() => onSelect(provider)}>
      Войти через {provider}
    </button>
  );
}

export function LoginForm() {
  const [remembered] = useState(hasSavedSession);
  const [message, setMessage] = useState(
    remembered ? "Учебная сессия восстановлена." : "",
  );
  const [confettiId, setConfettiId] = useState<number | null>(null);

  function handleSocial(provider: string) {
    setMessage(`Вход через ${provider} показан в демонстрационном режиме.`);
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const fields = event.currentTarget.elements;
    const email = fields.namedItem("email");
    const password = fields.namedItem("password");
    const remember = fields.namedItem("remember");

    if (
      !(email instanceof HTMLInputElement) ||
      !(password instanceof HTMLInputElement) ||
      !(remember instanceof HTMLInputElement)
    ) {
      return;
    }

    const error = validateLogin(
      { email: email.value, password: password.value },
      email.validity.typeMismatch,
    );

    if (error) {
      setMessage(error.message);
      if (error.field === "email") email.focus();
      if (error.field === "password") password.focus();
      return;
    }

    password.value = "";
    setMessage("Учебный вход выполнен.");

    if (!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setConfettiId((current) => (current ?? 0) + 1);
    }

    try {
      if (remember.checked) {
        localStorage.setItem(sessionKey, demoEmail);
      } else {
        localStorage.removeItem(sessionKey);
      }
    } catch {
      setMessage("Учебный вход выполнен. Хранилище браузера недоступно.");
    }
  }

  return (
    <form
      className="card"
      id="login-form"
      aria-labelledby="login-title"
      noValidate
      onSubmit={handleSubmit}
    >
      <h1 className="card-header" id="login-title">
        Вход
      </h1>

      <SocialButton provider="MAX" onSelect={handleSocial} />
      <SocialButton provider="ВКонтакте" onSelect={handleSocial} />

      <p>Или войдите по электронной почте</p>

      <LoginField
        id="email"
        label="Электронная почта"
        defaultValue={remembered ? demoEmail : ""}
      />
      <LoginField id="password" label="Пароль" />

      <div>
        <input
          id="remember"
          name="remember"
          type="checkbox"
          defaultChecked={remembered}
        />
        <label htmlFor="remember">Сохранить сессию</label>
      </div>

      <button id="login-submit" type="submit">
        Войти
      </button>
      <p id="form-message" role="status">
        {message}
      </p>

      {confettiId !== null && (
        <span
          key={confettiId}
          className="confetti"
          aria-hidden="true"
          onAnimationEnd={() => setConfettiId(null)}
        >
          ✦ ✧ ✦ ✧ ✦
        </span>
      )}
    </form>
  );
}
