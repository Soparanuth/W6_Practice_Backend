import pool from "../utils/database.js";



export async function getArticlesByJournalist(id){


const [rows]=await pool.query(

`SELECT 

articles.*,
journalists.name

FROM articles

JOIN journalists

ON articles.journalist_id=journalists.id

WHERE journalists.id=?`,

[id]

);



return rows;

}