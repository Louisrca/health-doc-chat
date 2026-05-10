import Button from "../ui/Button/Button";
import Card from "../ui/Card/Card";
import InputFile from "../ui/InputFile/InputFile";
import * as styles from "./styles";
import { HiArrowSmUp } from "react-icons/hi";

const Chat = () => {
  const buttonIcon = <HiArrowSmUp className="h-4 w-4" />;

  return (
    <div className={styles.container}>
      <div className={styles.messagesContainer}>
        <Card>
          <p className="text-center">
            Poser une question relative aux documents uploadés pour obtenir des
            réponses précises et pertinentes ou ajouter de nouveaux documents.
          </p>
          <InputFile />
        </Card>
      </div>
      <form className={styles.inputContainer}>
        <input
          type="text"
          aria-multiline="true"
          placeholder="Type your message..."
          className={styles.input}
        />
        <Button variant="send" icon={buttonIcon} />
      </form>
    </div>
  );
};

export default Chat;
