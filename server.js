import express from "express";
import cors from "cors";

import articleRoutes from "./routes/articleRoutes.js";
import journalistRoutes from "./routes/journalistRoutes.js";


const app = express();


app.use(cors());
app.use(express.json());


app.use("/api/articles", articleRoutes);
app.use("/api/journalists", journalistRoutes);



app.listen(3000,()=>{

    console.log("Server running on port 3000");

});
