import React from "react";
import styles from "./MyInput.module.css";
import closeButton from "@/assets/close-button.svg";

interface MyInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onClose?: () => void;
  showClose?: boolean;
}

export const MyInput: React.FC<MyInputProps> = ({
  onClose,
  showClose,
  ...props
}) => {
  return (
    <div className={styles.myInputWrapper}>
      <input className={styles.myInput} {...props} type="text" />
      {showClose && (
        <button
          onClick={onClose}
          type="button"
          className={styles.myInputCloseButton}
        >
          <img src={closeButton} alt="closeButton" />
        </button>
      )}
    </div>
  );
};
