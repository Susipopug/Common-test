import React, { useState } from "react";
import styles from "./Register.module.css";
import { Button, Input } from "antd";

export const Register: React.FC = () => {
  const sendForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    console.log(Object.fromEntries(new FormData(form).entries()));
  };
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   // Обработка регистрации
  // };

  return (
    <div className={styles.container}>
      {/* Иконка и изображение */}
      <div className={styles.logo}>
        <img src="../../../public/hands2.png" alt="key" />
      </div>

      {/* Заголовок */}
      <div className={styles.title}>Создать аккаунт</div>
      <div className={styles.subtitle}>
        Введите свой адрес электронной почты и пароль
      </div>

      {/* Форма регистрации */}
      <form className={styles.form} onSubmit={sendForm}>
        <Input
          type="email"
          name="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          allowClear
          // onClose={() => setEmail("")}
          // showClose={email ? true : false}
        />
        <Input
          type="password"
          name="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          allowClear
          // onClose={() => setPassword("")}
          // showClose={password ? true : false}
        />

        <Button type="primary" htmlType="submit" disabled={false}>
          Зарегистрироваться
        </Button>
      </form>

      {/* Разделитель */}
      <div className={styles.separator}>или</div>

      {/* Кнопка входа через Google */}
      <button className={styles.googleButton}>
        <img
          src="../../../public/Google.svg"
          alt="Google"
          className={styles.googleIcon}
        />
        Google
      </button>
    </div>
  );
};
