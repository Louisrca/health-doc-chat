import { type Document } from "@Types/documents/documents.type";
import Button from "@UI/Button/Button";
import * as styles from "./styles";
import { useDownloadDocument } from "@/api/upload";

type DocumentListProps = {
  documents: Document[];
  onDelete: (id: string) => void;
};

const DocumentList = ({ documents, onDelete }: DocumentListProps) => {
  const { mutate: downloadDocument } = useDownloadDocument();

  return (
    <div className={styles.container}>
      <ul className={styles.list}>
        {documents.map((doc) => (
          <li key={doc.id} className={styles.listItem}>
            <span className={styles.listItemName}>{doc.name}</span>{" "}
            {Math.round(doc.size / 1024)} KB -{" "}
            {new Date(doc.createdAt).toLocaleString()} - {doc._count.chunks}{" "}
            chunks
            <Button onClick={() => onDelete(doc.id)} variant="danger">
              Supprimer
            </Button>
            <Button onClick={() => downloadDocument({ id: doc.id, name: doc.name })} variant="primary">
              Télécharger
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DocumentList;
