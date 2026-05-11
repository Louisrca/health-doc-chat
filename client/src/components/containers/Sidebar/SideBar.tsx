import { useDeleteConversation, useGetConversations } from "@Api/chat";
import { useConversation } from "@Contexts/ConversationContext";
import InputFile from "@Presentationals/InputFile/InputFile";
import Button from "@UI/Button/Button";
import { HiOutlinePlusSm } from "react-icons/hi";
import { IoIosArrowForward } from "react-icons/io";
import { useNavigate, useParams } from "react-router";
import * as styles from "./styles";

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

  const isConversationSelected = (conversationId: string) => {
    return id === conversationId ? "primary-selected" : "primary";
  };

  const { mutate: deleteConversation } = useDeleteConversation();

  const handleDelete = (id: string) => {
    deleteConversation(id);
    location.reload();
  };

  return (
    <aside className={styles.aside}>
      <div className={styles.container}>
        <h1 className={styles.title}>
          <div onClick={() => navigate("/")}>Wellbi</div>
        </h1>
        <InputFile />
        <Button
          onClick={() => navigate("/documents")}
          icon={<IoIosArrowForward className={styles.arrowIcon} />}
          buttonLabel="Consulter les documents"
        >
          Consulter les documents
        </Button>
        <Button
          onClick={() => navigate("/")}
          icon={<HiOutlinePlusSm className={styles.plusIcon} />}
          buttonLabel="Nouvelle conversation"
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
              <>
                <Button
                  variant={isConversationSelected(conversation.id)}
                  onClick={() => handleConversationClick(conversation.id)}
                  buttonLabel={`selectionner conversation ${conversation.name}`}
                  hasVerticalMenu
                  handleDelete={() => handleDelete(conversation.id)}
                >
                  {conversation.name}
                </Button>
              </>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};

export default SideBar;
