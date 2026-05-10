import type { JSX, ReactNode } from "react";
import * as styles from "./styles";

type ButtonProps = {
  children?: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "send";
  icon?: JSX.Element;
};

const Button = ({
  children,
  onClick,
  variant = "primary",
  icon,
}: ButtonProps) => {
  return (
    <button className={styles.button(variant)} onClick={onClick}>
      {children && <span>{children}</span>}
      {icon && <span>{icon}</span>}
    </button>
  );
};

export default Button;
