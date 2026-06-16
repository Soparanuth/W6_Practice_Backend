import * as repo from "../repository/sqlArticleRepository.js";




export async function getArticles(req,res){

try{

const data=await repo.getAll();

res.json(data);


}catch(e){

res.status(500).json(e.message);

}

}






export async function getArticle(req,res){


const data=
await repo.getById(req.params.id);


res.json(data);


}






export async function createArticle(req,res){


const data =
await repo.create(req.body);


res.json(data);


}






export async function updateArticle(req,res){


const data =
await repo.update(
req.params.id,
req.body
);


res.json(data);


}






export async function deleteArticle(req,res){


await repo.remove(req.params.id);


res.json({

message:"Article deleted"

});


}