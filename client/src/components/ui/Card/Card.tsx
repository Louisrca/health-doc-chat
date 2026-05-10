import * as styles from "./styles";

type CardProps = {
  children: React.ReactNode;
  variant?: "primary" | "question" | "answer";
};

const Card = ({ children, variant = "primary" }: CardProps) => {
  return <div className={styles.container(variant)}>{children}</div>;
};

export default Card;
