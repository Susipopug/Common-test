import { Link } from "react-router-dom";
import styles from "./Login.module.css";
import { Button, Input } from "antd";
import { useForm } from "react-hook-form";
import { LockOutlined } from "@ant-design/icons";

type Inputs = {
  email: string;
  password: string;
};

export const Login: React.FC = () => {
  const {
    register,
    handleSubmit,

    formState: { errors },
  } = useForm<Inputs>();
  const onSubmit = (data: Inputs) => console.log(data);

  // const sendForm = (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();
  //   const form = e.target as HTMLFormElement;
  //   console.log(Object.fromEntries(new FormData(form).entries()));
  // };

  return (
    <div className={styles.container}>
      <div className={styles.logo}>
        <img src="../../../public/key.png" alt="key" />
      </div>

      <div className={styles.title}>Войти аккаунт</div>
      <div className={styles.subtitle}>
        Введите свой адрес электронной почты и пароль
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        {/* <MyInput type="email" placeholder="Email@domain.com"></MyInput>
        <MyInput type="password" placeholder="Пароль"></MyInput>
        <MyButton disabled>Войти</MyButton> */}
        <Input
          {...register("email", { required: "Email is required" })}
          type="email"
          placeholder="Email"
          name="email"
          allowClear
        />
        {errors.email && <p>{errors.email.message}</p>}
        <div className={styles.passwordWrapper}>
          <Input.Password
            {...register("password", { required: "Password is required" })}
            type="password"
            placeholder="Пароль"
            name="password"
            allowClear
            suffix={<LockOutlined />} // `suffix` available since `5.27.0`
          />
        </div>
        {errors.password && <p>{errors.password.message}</p>}
        <Button type="primary" htmlType="submit">
          Войти
        </Button>
      </form>

      <div className={styles.separator}>или</div>

      <button className={styles.googleButton}>
        <img
          src="../../../public/Google.svg"
          alt="Google"
          className={styles.googleIcon}
        />
        Google
      </button>

      <div className={styles.forgot}>Забыли пароль</div>
      <div className={styles.register}>
        <Link to="/register">Зарегистрироваться</Link>
      </div>
    </div>
  );
};
