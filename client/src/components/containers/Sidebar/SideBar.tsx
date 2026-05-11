import { useNavigate, useParams } from "react-router";
import { useGetConversations } from "@Api/chat";
import InputFile from "@Presentationals/InputFile/InputFile";
import Button from "@UI/Button/Button";
import * as styles from "./styles";
import { useConversation } from "@Contexts/ConversationContext";
import { HiOutlinePlusSm } from "react-icons/hi";

const SideBar = () => {
  const { data: conversations } = useGetConversations();

  const { setConversationName } = useConversation();

  const navigate = useNavigate();
  const { id } = useParams();

  const isEmpty = !conversations || conversations.length === 0;

  const handleConversationClick = (conversationId: string) => {
    setConversationName?.(
      conversations?.find((conv: { id: string }) => conv.id === conversationId)
        ?.name ?? "",
    );
    navigate(`/conversation/${conversationId}`);
  };

  const isSelected = (conversationId: string) => {
    return id === conversationId ? "primary-selected" : "primary";
  };

  return (
    <aside className={styles.aside}>
      <div className={styles.container}>
        <h1 className={styles.title}>Wellbi</h1>
        <InputFile />
        <Button
          onClick={() => navigate("/")}
          icon={<HiOutlinePlusSm className={styles.plusIcon} />}
        >
          Nouvelle conversation
        </Button>
        <div className={styles.separator}></div>
        {isEmpty ? (
          <div className={styles.emptyContainer}>
            <span>Aucun conversation commencée.</span>
          </div>
        ) : (
          <div className={styles.conversationsContainer}>
            {conversations.map((conversation: { id: string; name: string }) => (
              <Button
                variant={isSelected(conversation.id)}
                onClick={() => handleConversationClick(conversation.id)}
              >
                {conversation.name}
              </Button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};

export default SideBar;
