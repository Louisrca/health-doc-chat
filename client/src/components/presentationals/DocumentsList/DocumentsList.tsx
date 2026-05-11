import { type Document } from "@Types/documents/documents.type";
import Button from "@UI/Button/Button";
import * as styles from "./styles";

type DocumentListProps = {
  documents: Document[];
  onDelete: (id: string) => void;
};

const DocumentList = ({ documents, onDelete }: DocumentListProps) => {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Documents téléchargés</h2>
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
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DocumentList;
