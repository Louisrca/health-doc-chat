import InputFile from "@Presentationals/InputFile/InputFile";
import Card from "@UI/Card/Card";
import * as styles from "./styles";

const ChatMessagesPlaceholder = () => {
  return (
    <div className={styles.empytContainer}>
      <div className={styles.content}>
        <p className={styles.helloMessage}>
          Bonjour ! 👋 <br />
        </p>
        <Card>
          <p className={styles.description}>
            Ajoute de nouveaux documents ou pose une question directement dans
            le chat pour commencer la conversation.
          </p>
          <InputFile />
        </Card>
      </div>
    </div>
  );
};

export default ChatMessagesPlaceholder;
