import { useState } from "react";
import styles from "./AuthForm.module.css";
import logo from "../assets/Union.png";
function RegisterForm() {
  return (
    <div className={styles.container} dir="rtl">
      <h1>بوت کمپ بوتو استارت</h1>
      <form className={styles.card}>
        <img src={logo} alt="logo" />

        <h2>فرم ثبت نام</h2>
        <input className={styles.input} type="text" placeholder="نام کاربر" />
        <input className={styles.input} type="password" placeholder="رمز عبور" />
        <input className={styles.input} type="password" placeholder="تکرار رمز عبور" />
        <button className={styles.submit} type="submit"> ثبت نام </button>
        <a href="#">حساب کاربری داری؟</a>
      </form>
    </div>
  );
}

export default RegisterForm;
