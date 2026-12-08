import { LoginForm } from "./LoginForm";
import { createRoot } from "react-dom/client";

function App() {
  return (
    <>
      <header className="header">Студия</header>

      <main className="main">
        <LoginForm />
      </main>

      <footer className="footer">подвал</footer>
    </>
  );
}

const root = document.getElementById("root");

if (!root) {
  throw new Error("Не найден контейнер #root.");
}

createRoot(root).render(<App />);
