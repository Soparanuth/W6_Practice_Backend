import pool from "../utils/database.js";



export async function getAll(){


const [rows] =
await pool.query(

`SELECT 
articles.*,
journalists.name AS journalist_name

FROM articles

LEFT JOIN journalists

ON articles.journalist_id = journalists.id`

);


return rows;

}





export async function getById(id){


const [rows] =
await pool.query(

`SELECT 
articles.*,
journalists.name AS journalist_name,
journalists.email

FROM articles

LEFT JOIN journalists

ON articles.journalist_id = journalists.id

WHERE articles.id=?`,

[id]

);


return rows[0];

}






export async function create(article){


const {

title,
content,
journalist_id

}=article;



const [result]=await pool.query(

`INSERT INTO articles
(title,content,journalist_id)

VALUES (?,?,?)`,

[
title,
content,
journalist_id
]

);



return {

id:result.insertId,
...article

};


}





export async function update(id,article){


await pool.query(

`UPDATE articles

SET title=?,
content=?,
journalist_id=?

WHERE id=?`,

[
article.title,
article.content,
article.journalist_id,
id
]

);



return getById(id);

}






export async function remove(id){


await pool.query(

"DELETE FROM articles WHERE id=?",

[id]

);


}