import express from "express";

import {

getJournalistArticles

} from "../controllers/journalistController.js";



const router=express.Router();



router.get(
"/:id/articles",
getJournalistArticles
);



export default router;