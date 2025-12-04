export const typeDefs = `#graphql
    type Query {
        posts(oldestFirst: Boolean, count: Int): [Post],
        post(id: Int!): Post
    }

    type Post {
        id: Int
        title: String
        author: String,
        text: String,
        comments (oldestFirst: Boolean, count: Int): [Comment],
        commentsCount: Int
    }

    type Comment {
        id: Int,
        postId: Int,
        text: String
    }       
`;