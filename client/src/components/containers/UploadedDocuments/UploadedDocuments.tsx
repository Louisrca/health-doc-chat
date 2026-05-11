import ContentWrapper from "@UI/ContentWrapper/ContentWrapper";
import { useGetDocuments, useDeleteDocument } from "@Api/upload";
import DocumentList from "@Presentationals/DocumentsList/DocumentsList";
import * as styles from "./styles";

const UploadedDocuments = () => {
  const { data: documents, isLoading, error } = useGetDocuments();
  const { mutate: deleteDocument } = useDeleteDocument();
  return (
    <ContentWrapper>
      <div className={styles.container}>
        {/* <h1 className={styles.title}>
          Documents chargés
        </h1> */}
        {isLoading && <p>Chargement de vos documents...</p>}
        {error && <p>Error: {error.message}</p>}
        {documents && documents.length === 0 && <p>Aucun document chargé.</p>}
        {documents && documents.length > 0 && (
          <DocumentList documents={documents} onDelete={deleteDocument} />
        )}
      </div>
    </ContentWrapper>
  );
};

export default UploadedDocuments;
