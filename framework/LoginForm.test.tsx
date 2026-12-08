// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { LoginForm } from "./LoginForm";

afterEach(() => {
  cleanup();
  localStorage.clear();
});

test("просит ввести почту и переводит фокус в поле", () => {
  render(<LoginForm />);

  fireEvent.click(screen.getByRole("button", { name: "Войти" }));

  expect(screen.getByRole("status").textContent).toBe("Введите электронную почту.");
  expect(document.activeElement).toBe(screen.getByLabelText("Электронная почта"));
});

test("показывает ошибку при неверной учебной паре", () => {
  render(<LoginForm />);

  fireEvent.change(screen.getByLabelText("Электронная почта"), {
    target: { value: "demo@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Пароль"), {
    target: { value: "wrong123" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Войти" }));

  expect(screen.getByRole("status").textContent).toBe(
    "Почта или пароль не совпадают с учебной парой.",
  );
});

test("запоминает учебную сессию и восстанавливает её при открытии формы", () => {
  const { unmount } = render(<LoginForm />);

  fireEvent.change(screen.getByLabelText("Электронная почта"), {
    target: { value: "demo@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Пароль"), {
    target: { value: "demo1234" },
  });
  fireEvent.click(screen.getByRole("checkbox", { name: "Сохранить сессию" }));
  fireEvent.click(screen.getByRole("button", { name: "Войти" }));

  expect(screen.getByRole("status").textContent).toBe("Учебный вход выполнен.");
  expect(localStorage.getItem("studio-demo-session")).toBe("demo@example.com");

  unmount();
  render(<LoginForm />);

  expect(screen.getByRole("status").textContent).toBe("Учебная сессия восстановлена.");
  expect(screen.getByLabelText("Электронная почта")).toHaveProperty(
    "value",
    "demo@example.com",
  );
  expect(screen.getByLabelText("Пароль")).toHaveProperty("value", "");
  expect(screen.getByRole("checkbox", { name: "Сохранить сессию" })).toHaveProperty(
    "checked",
    true,
  );
});

test("показывает сообщение при нажатии кнопки соцсети", () => {
  render(<LoginForm />);

  fireEvent.click(screen.getByRole("button", { name: "Войти через MAX" }));

  expect(screen.getByRole("status").textContent).toBe(
    "Вход через MAX показан в демонстрационном режиме.",
  );
});
