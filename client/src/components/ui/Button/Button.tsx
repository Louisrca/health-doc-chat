import type { JSX, ReactNode } from "react";
import * as styles from "./styles";

type ButtonProps = {
  children?: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "send" | "pending" | "primary-selected";
  icon?: JSX.Element;
  isSubmit?: boolean;
};

const Button = ({
  children,
  onClick,
  variant = "primary",
  icon,
  isSubmit = false,
}: ButtonProps) => {
  return (
    <button
      className={styles.button(variant)}
      onClick={onClick}
      type={isSubmit ? "submit" : "button"}
    >
      {children && <span>{children}</span>}
      {icon && <span>{icon}</span>}
    </button>
  );
};

export default Button;
