import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import leaguesRoutes from "./routes/leaguesRoutes.js"
import teamsRoutes from "./routes/teamsRoutes.js"
import {connectDB} from "./config/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000

app.use(cors());
app.use(express.json());

app.use("/leagues", leaguesRoutes);
app.use("/teams", teamsRoutes);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server started on port: ${PORT}`)
    })
})