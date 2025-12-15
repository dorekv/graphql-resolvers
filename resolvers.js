//import db from './db.js';

export const resolvers = { 
    Query: {
        posts: (_, args, context, info) => {
            console.log(info.path);
            //console.log(context.user);

            const { oldestFirst, count } = args;
            const order = oldestFirst ? "" : "ORDER by id DESC";
            const limit = count ? `LIMIT ${count}` : "";
            const posts = context.db
                .prepare(`SELECT * FROM posts ${order} ${limit}`)
                .all(); // redo ${order} ${limit} as unsafe

            return posts;
        },

        post: (_, args, context, info) => {
            console.log("Resolving: ", info.parentType.name, ".", info.fieldName); // loging resolver info
            console.log(info.fieldNodes[0].selectionSet.selections.map(field => field.name.value)); // loging requested fields

            const { id } = args;
            const post = context.db
                .prepare(`SELECT * FROM posts WHERE id = @id`)
                .get({ id });

            return post;
        },
        comments: (_, { ids },context ) => {
            const comments = context.db
                .prepare(`SELECT * FROM comments WHERE id IN (${ids.join(", ")})`)
                .all();   
            return comments;
        },
        users: (_, __, context) => {
            const users = context.db
                .prepare(`SELECT * FROM users`)
                .all();   
            return users;
        }
    },

    Mutation: {
        createPost: (_, {newPostInput: { title, author, text }}, context) => {
            const post = context.db
                .prepare(`INSERT INTO posts (title, author, text) VALUES (?, ?, ?) RETURNING *`)
                .get(title, author, text);

            return post;
        },

        editPost: (_ , {editPostInput: {id, title, author, text} }, context) => {
            const post = context.db
                .prepare(`UPDATE posts SET title = ?, author = ?, text = ? WHERE id = ? RETURNING *`)
                .get(title, author, text, id);

            return post;
        },

        deletePost: (_, {id}, context) => {
            const result = context.db
                .prepare(`DELETE FROM posts WHERE id = ?`)
                .run(id);

            console.log(result);
            console.log(result.changes > 0);
            return result.changes > 0;
        }
    },

    Post: {
        comments: (parent, args, context) => {
            console.log(parent.id);

            const { oldestFirst, count } = args;
            const order = oldestFirst ? "" : "ORDER by id DESC";
            const limit = count ? `LIMIT ${count}` : "";
            const comments = context.db
                .prepare(`SELECT * FROM comments WHERE postId = ? ${order} ${limit}`)
                .all(parent.id); // redo ${order} ${limit} as unsafe

            return comments;
        },
        commentsCount: (parent, _, context) => {
            const { commentsCount } = context.db
                .prepare(`SELECT COUNT(*) as commentsCount FROM comments WHERE postId = ?`)
                .get(parent.id);

            return commentsCount;
        }
    },
    Comment: {
        post: (parent, _, context, info) => {
            console.log(info.returnType);

            const cash = context.cash
            const sql = `SELECT * FROM posts WHERE id = ${parent.postId}`;

            if (!cash.has(sql)) {
                const post = context.db.prepare(sql).get();
                cash.set(sql, post);
            }
            
            return cash.get(sql);
        },
        user: (parent, _, context) => {
            const user = context.db
                .prepare(`SELECT * FROM users WHERE id = ?`)
                .get(parent.userId);       
            return user;
        }
    },

    User: {
        __resolveType: (obj) => {
            const userTypes = {
                BEGGINER: "BeginnerUser",
                ADVANCED: "AdvancedUser",
                EXPERT: "ExpertUser"
            }

            return userTypes[obj.type] || null; 
        },
        

        comment: (parent, _, context) => {
            const cash = context.cash
            const sql = `SELECT * FROM comments WHERE id = ${parent.id}`;


            if (!cash.has(sql)) {
                const post = context.db.prepare(sql).get();
                cash.set(sql, post);
            }
            
            return cash.get(sql);
        }
    }
};