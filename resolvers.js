import db from './db.js';

export const resolvers = { 
    Query: {
        posts: () => {
            const posts = db.prepare('SELECT * FROM posts').all();
            return posts;
        }
    },
};