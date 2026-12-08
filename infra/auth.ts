export const demoEmail = "demo@example.com";
const demoPassword = "demo1234";

type LoginCredentials = {
  email: string;
  password: string;
};

type LoginError = {
  field: "email" | "password" | null;
  message: string;
};

export function validateLogin(
  { email, password }: LoginCredentials,
  emailTypeMismatch: boolean,
): LoginError | null {
  const address = email.trim();

  if (address === "") {
    return { field: "email", message: "Введите электронную почту." };
  }

  if (emailTypeMismatch) {
    return { field: "email", message: "Укажите почту в формате name@example.com." };
  }

  if (password.length < 8) {
    return { field: "password", message: "Пароль должен содержать хотя бы 8 символов." };
  }

  if (address !== demoEmail || password !== demoPassword) {
    return { field: null, message: "Почта или пароль не совпадают с учебной парой." };
  }

  return null;
}
