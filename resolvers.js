import db from './db.js';

export const resolvers = { 
    Query: {
        posts: (parent) => {
            console.log(parent);
            const posts = db.prepare(`SELECT * FROM posts`).all();
            return posts;
        }
    },

    Post: {
        comments: (parent) => {
            console.log(parent.id);
            const comments = db.prepare(`SELECT * FROM comments WHERE postId = ${parent.id}`).all();            
            return comments;
        },
        commentsCount: (parent) => {
            const { commentsCount } = db.prepare(`SELECT COUNT(*) as commentsCount FROM comments WHERE postId = ${parent.id}`).get();
            return commentsCount;
        }
    }
};