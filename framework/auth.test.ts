import { expect, test } from "vitest";
import { validateLogin } from "./auth";

test("просит ввести почту, если поле пустое", () => {
  expect(validateLogin({ email: "", password: "demo1234" }, false)).toEqual({
    field: "email",
    message: "Введите электронную почту.",
  });
});

test("показывает подсказку, если браузер обнаружил неверный формат почты", () => {
  expect(validateLogin({ email: "demo", password: "demo1234" }, true)).toEqual({
    field: "email",
    message: "Укажите почту в формате name@example.com.",
  });
});

test("отклоняет пароль из семи символов", () => {
  expect(
    validateLogin({ email: "demo@example.com", password: "demo123" }, false),
  ).toEqual({
    field: "password",
    message: "Пароль должен содержать хотя бы 8 символов.",
  });
});

test("отклоняет неверный пароль подходящей длины", () => {
  expect(
    validateLogin({ email: "demo@example.com", password: "wrong123" }, false),
  ).toEqual({
    field: null,
    message: "Почта или пароль не совпадают с учебной парой.",
  });
});

test("принимает правильную учебную пару", () => {
  expect(
    validateLogin({ email: "demo@example.com", password: "demo1234" }, false),
  ).toBeNull();
});
