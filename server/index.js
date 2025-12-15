import express from "express";
import cors from "cors"

const app = express();

app.use(express.json());
app.use(cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:4000"]
}));

app.get("/api/message", (req, res) => {
    res.json({ message: "Hello from server" })
})

const PORT = 3000

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})