import Snackbar from "@mui/material/Snackbar";
import { type ChangeEvent, useEffect, useState } from "react";
import { HiOutlineUpload } from "react-icons/hi";
import { useUploadFile } from "@Contexts/UploadFileContext";
import * as styles from "./styles";
import { HiOutlineX } from "react-icons/hi";
import CircularProgress from "@mui/material/CircularProgress";

const InputFile = () => {
  const { uploadDocument, isPending, isSuccess } = useUploadFile();
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  useEffect(() => {
    if (!isPending && isSuccess) setSnackbarOpen(true);
  }, [isPending, isSuccess]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || isPending) return;
    uploadDocument(file);
    e.target.value = "";
  };

  const handleCloseSnackbar = () => setSnackbarOpen(false);

  return (
    <div className={styles.container}>
      <input
        type="file"
        id="file-upload"
        accept=".pdf"
        className="hidden"
        onChange={isPending ? undefined : handleChange}
        disabled={isPending}
      />
      <label htmlFor="file-upload" className={styles.label}>
        <span>{isPending ? "Uploading..." : "Upload File"}</span>
        <span className={styles.labelContainerIcon}>
          {isPending ? (
            <CircularProgress
              aria-label="Loading…"
              size={14}
              sx={{
                color: "#432dd7",
              }}
            />
          ) : (
            <HiOutlineUpload className={styles.uploadIcon} />
          )}
        </span>
      </label>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        message="Fichier uploadé avec succès"
        action={
          <span className={styles.closeButton} onClick={handleCloseSnackbar}>
            <HiOutlineX />
          </span>
        }
      />
    </div>
  );
};

export default InputFile;
