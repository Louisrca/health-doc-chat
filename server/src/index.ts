import express from "express";
import cors from "cors";
import chatRoutes from "./routes/chat.route.js";
import documentRoutes from "./routes/documents.route.js";

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(cors());
app.use(express.json());

app.use("/api/v1/chat", chatRoutes);
app.use("/api/v1/documents", documentRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
