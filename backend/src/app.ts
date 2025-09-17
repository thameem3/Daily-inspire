import express from "express"
import cors from "cors"
import authRoutes from "./routes/users/authRoutes"
import profileRoutes from "./routes/users/profileRoutes"
import inspirationRoutes from "./routes/Inspiration/inspirationRoutes"
import myInspirationRoutes from "./routes/myinspiration/myInspirationRoutes"
import categoryRoutes from "./routes/category/categoryRoutes"
import journalRoutes from "./routes/journal/journalRoutes"
import userquotesRoutes from "./routes/userquotes/userquotesRoutes"


const app = express();

app.use(cors())
app.use(express.json());
app.use("/api/auth", authRoutes)
app.use("/api/profile",profileRoutes )
app.use("/api/inspiration",inspirationRoutes)
app.use("/api/myinspiration",myInspirationRoutes)
app.use("/api/categories", categoryRoutes)
app.use("/api/journal",journalRoutes)
app.use("/api/userquote",userquotesRoutes)


export default app;
