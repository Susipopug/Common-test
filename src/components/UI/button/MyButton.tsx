import type React from "react";
import styles from "./MyButton.module.css";

interface MyButtonProps {
  children: React.ReactNode;
  disabled?: boolean;
}

export const MyButton: React.FC<MyButtonProps> = ({ children, ...props }) => {
  return (
    <button {...props} type="submit" className={styles.myBtn}>
      {children}
    </button>
  );
};
