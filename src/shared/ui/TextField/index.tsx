import { useId } from "react";
import styles from "./styles.module.scss";

type Props = {
  label: string;
  error?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>;

export const TextField = ({ label, error = false, ...props }: Props) => {
  const id = useId();

  return (
    <div
      className={`${styles.wrapper} ${props.disabled ? styles.disabled : ""}`}
    >
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <input
        disabled={props.disabled}
        id={id}
        className={`${styles.input} ${error ? styles.error : ""}`}
        {...props}
      />
    </div>
  );
};
