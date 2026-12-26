import React from 'react'
import styles from "./AuthForm.module.css";
import logo from "../assets/Union.png"; 
function LoginForm() {
  return (
    <div className={styles.container}>
          <form className={styles.card}>
              <img src={logo} alt="" />
              <h1>فرم ورود</h1>
              <input className={styles.input} type="text" placeholder='نام کاربری' />
              <input className={styles.input} type="password" placeholder='رمز عبور' />
              <button className={styles.submit} type="button"> ورود   </button>
              <a href="#">ایجاد حساب کاربری </a>
      </form>
    </div>
  )
}

export default LoginForm
