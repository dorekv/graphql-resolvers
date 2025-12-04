import db from './db.js';

export const resolvers = { 
    Query: {
        posts: (_, args) => {
            const { oldestFirst, count } = args;
            const order = oldestFirst ? "" : "ORDER by id DESC";
            const limit = count ? `LIMIT ${count}` : "";
            const posts = db.prepare(`SELECT * FROM posts ${order} ${limit}`).all(); // redo ${order} ${limit} as unsafe  
            return posts;
        },
        post: (_, args) => {
            const { id } = args;
            const post = db.prepare(`SELECT * FROM posts WHERE id = @id`).get({ id });
            return post;
        }
    },

    Post: {
        comments: (parent, args) => {
            console.log(parent.id);

            const { oldestFirst, count } = args;
            const order = oldestFirst ? "" : "ORDER by id DESC";
            const limit = count ? `LIMIT ${count}` : "";
            const comments = db.prepare(`SELECT * FROM comments WHERE postId = ? ${order} ${limit}`).all(parent.id); // redo ${order} ${limit} as unsafe     
            return comments;
        },
        commentsCount: (parent) => {
            const { commentsCount } = db.prepare(`SELECT COUNT(*) as commentsCount FROM comments WHERE postId = ?`).get(parent.id);
            return commentsCount;
        }
    }
};