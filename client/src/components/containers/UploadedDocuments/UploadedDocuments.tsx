import ContentWrapper from "@UI/ContentWrapper/ContentWrapper";
import { useGetDocuments, useDeleteDocument } from "@Api/upload";
import DocumentList from "@Presentationals/DocumentsList/DocumentsList";
import * as styles from "./styles";
import EmptyMessagesPlaceholder from "@/components/presentationals/EmptyMessagesPlaceholder/EmptyMessagesPlaceholder";
import InputFile from "@/components/presentationals/InputFile/InputFile";

const UploadedDocuments = () => {
  const { data: documents, isLoading, error } = useGetDocuments();
  const { mutate: deleteDocument } = useDeleteDocument();

  const isEmpty = documents && documents.length === 0;
  return (
    <ContentWrapper>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Documents téléchargés </h2>
          {!isEmpty && <InputFile />}
        </div>

        {isLoading && <p>Chargement de vos documents...</p>}
        {error && <p>Error: {error.message}</p>}
        {isEmpty && (
          <span className="mt-8">
            <EmptyMessagesPlaceholder description="Tes documents apparaîtront ici. Importe un fichier pour que l'IA puisse s'appuyer sur tes données." />
          </span>
        )}
        {documents && documents.length > 0 && (
          <DocumentList documents={documents} onDelete={deleteDocument} />
        )}
      </div>
    </ContentWrapper>
  );
};

export default UploadedDocuments;
