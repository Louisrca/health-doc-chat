import { useState, type JSX, type ReactNode } from "react";
import * as styles from "./styles";
import ConversationDropDownMenu from "../ConversationDropDownMenu/ConversationDropDownMenu";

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
  hasVerticalMenu?: boolean;
  handleDelete?: () => void;
};

const Button = ({
  children,
  onClick,
  variant = "primary",
  icon,
  isSubmit = false,
  buttonLabel,
  hasVerticalMenu = false,
  handleDelete,
}: ButtonProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <button
      className={styles.button(variant)}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      type={isSubmit ? "submit" : "button"}
      id={buttonLabel}
      aria-label={buttonLabel}
    >
      {children && <span>{children}</span>}
      {icon && <span>{icon}</span>}
      {hasVerticalMenu && (isHovered || isMenuOpen) && (
        <span className="flex h-full items-center">
          <ConversationDropDownMenu
            onOpenChange={setIsMenuOpen}
            handleDelete={handleDelete}
          />
        </span>
      )}
    </button>
  );
};

export default Button;
