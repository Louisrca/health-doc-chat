import type { ConversationEntry } from "@Types/conversations/conversation.type";
import MarkdownPreview from "@uiw/react-markdown-preview";
import Card from "@UI/Card/Card";
import * as styles from "./styles";

type ChatMessagesProps = {
  conversationName?: string;
  conversationHistory: ConversationEntry[];
};

const ChatMessages = ({
  conversationName,
  conversationHistory,
}: ChatMessagesProps) => {
  return (
    <div className={styles.container}>
      {conversationName && (
        <h1 className={styles.chatTitle}>{conversationName}</h1>
      )}

      {conversationHistory.map((entry, index) => (
        <div key={index} className={styles.messageContainer}>
          <div className={styles.questionContainer}>
            <Card variant="question">
              <p className={styles.questionContent}>{entry.question}</p>
            </Card>
          </div>

          <div className={styles.answerContainer}>
            {entry.answer ? (
              <Card variant="answer">
                <MarkdownPreview
                  source={entry.answer}
                  style={{
                    fontSize: "0.75rem",
                    backgroundColor: "transparent",
                    color: "#4b5563",
                  }}
                />
              </Card>
            ) : (
              <span className={styles.loadingDots}>
                <span className={styles.logo}>Wellbi </span> est entrain de
                répondre...
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ChatMessages;
