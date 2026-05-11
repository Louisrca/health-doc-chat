import type { JSX, ReactNode } from "react";
import * as styles from "./styles";

type ButtonProps = {
  children?: ReactNode;
  onClick?: () => void;
  variant?:
    | "primary"
    | "secondary"
    | "send"
    | "pending"
    | "primary-selected"
    | "danger";
  icon?: JSX.Element;
  isSubmit?: boolean;
  buttonLabel?: string;
};

const Button = ({
  children,
  onClick,
  variant = "primary",
  icon,
  isSubmit = false,
  buttonLabel,
}: ButtonProps) => {
  return (
    <button
      className={styles.button(variant)}
      onClick={onClick}
      type={isSubmit ? "submit" : "button"}
      id={buttonLabel}
      aria-label={buttonLabel}
    >
      {children && <span>{children}</span>}
      {icon && <span>{icon}</span>}
    </button>
  );
};

export default Button;
