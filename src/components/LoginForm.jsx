import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./AuthForm.module.css";
import logo from "../assets/Union.png";

function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password) {
      setError("نام کاربری و رمز عبور را وارد کنید");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        setError("نام کاربری یا رمز عبور اشتباه است");
        return;
      }

      const data = await res.json();
      localStorage.setItem("token", data.token);
      navigate("/products");
    } catch {
      setError("ارتباط با سرور برقرار نشد");
    }
  };

  return (
    <div className={styles.container}>
      <form className={styles.card} onSubmit={handleSubmit}>
        <img src={logo} alt="" />
        <h1>فرم ورود</h1>
        <input
          className={styles.input}
          type="text"
          placeholder="نام کاربری"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          className={styles.input}
          type="password"
          placeholder="رمز عبور"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p role="alert">{error}</p>}
        <button className={styles.submit} type="submit">
          ورود
        </button>
        <Link to="/register">ایجاد حساب کاربری</Link>
      </form>
    </div>
  );
}

export default LoginForm;
