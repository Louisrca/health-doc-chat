import InputFile from "@Presentationals/InputFile/InputFile";
import Card from "@UI/Card/Card";
import * as styles from "./styles";
type ChatMessagesPlaceholderProps = {
  description?: string;
  isHelloMessageEnabled?: boolean;
};

const ChatMessagesPlaceholder = ({
  description = "Ajoute de nouveaux documents ou pose une question directement dans le chat pour commencer la conversation.",
  isHelloMessageEnabled = false,
}: ChatMessagesPlaceholderProps) => {
  return (
    <div className={styles.empytContainer}>
      <div className={styles.content}>
        {isHelloMessageEnabled && (
          <p className={styles.helloMessage}>
            Bonjour ! 👋 <br />
          </p>
        )}
        <Card>
          <p className={styles.description}>{description}</p>
          <InputFile />
        </Card>
      </div>
    </div>
  );
};

export default ChatMessagesPlaceholder;
