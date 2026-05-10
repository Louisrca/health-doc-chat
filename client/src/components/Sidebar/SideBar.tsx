import { useNavigate } from "react-router";
import { useGetConversations } from "../../api/chat";
import InputFile from "../InputFile/InputFile";
import Button from "../ui/Button/Button";
import * as styles from "./styles";
import { useConversation } from "../../context/ConversationContext";

const SideBar = () => {
  const { data: conversations } = useGetConversations();

  const { setConversationName } = useConversation();

  const navigate = useNavigate();

  const isEmpty = !conversations || conversations.length === 0;

  const handleConversationClick = (conversationId: string) => {
    setConversationName?.(
      conversations?.find((conv: { id: string }) => conv.id === conversationId)
        ?.name ?? "",
    );
    navigate(`/conversation/${conversationId}`);
  };

  return (
    <aside className={styles.aside}>
      <div className={styles.container}>
        <InputFile />
        <div className="h-[0.05rem] w-full bg-stone-300"></div>
        {isEmpty ? (
          <div className="flex h-16 items-center justify-center text-xs text-olive-500">
            <span>Aucun fichier chargé.</span>
          </div>
        ) : (
          conversations.map((conversation: { id: string; name: string }) => (
            <Button
              variant="primary"
              onClick={() => handleConversationClick(conversation.id)}
            >
              {conversation.name}
            </Button>
          ))
        )}
      </div>
    </aside>
  );
};

export default SideBar;
