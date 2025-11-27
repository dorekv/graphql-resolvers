import db from  "./db.js";
import { posts, comments } from "./db-data.js";

const postInserts = posts
    .map(( { title, author, text } ) => `('${title}', '${author}', '${text}')`)
    .join(", ");

const commentInserts = comments
    .map(( { postId, text } ) => `(${postId}, '${text}')`)
    .join(", ");

const sql = `
    BEGIN;  

    INSERT INTO posts (title, author, text) VALUES ${postInserts};
    INSERT INTO comments (postId, text) VALUES ${commentInserts};       

    COMMIT;
`;

try {
    db.exec(sql);
    console.log("Database seeded successfully.");
} catch (error) {
    console.error("Error seeding database:", error);
}
