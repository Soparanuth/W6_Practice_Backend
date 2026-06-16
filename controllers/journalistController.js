import {

getArticlesByJournalist

} from "../repository/sqlJournalistRepository.js";




export async function getJournalistArticles(req,res){


const data =
await getArticlesByJournalist(
req.params.id
);


res.json(data);


}