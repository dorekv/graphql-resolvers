import db from  "./db.js";
import { posts, users, comments} from "./db-data.js";

const postInserts = posts
    .map(( { title, author, text } ) => `('${title}', '${author}', '${text}')`)
    .join(", ");

const userInserts = users
    .map(( { name, type } ) => `('${name}', '${type}')`)
    .join(", ");

const commentInserts = comments
    .map(( { postId, userId, text } ) => `(${postId}, ${userId}, '${text}')`)
    .join(", ");

const sql = `
    BEGIN;  

    INSERT INTO posts (title, author, text) VALUES ${postInserts};
    INSERT INTO users (name, type) VALUES ${userInserts};
    INSERT INTO comments (postId, userId, text) VALUES ${commentInserts};       

    COMMIT;
`;

try {
    db.exec(sql);
    console.log("Database seeded successfully.");
} catch (error) {
    console.error("Error seeding database:", error);
}
