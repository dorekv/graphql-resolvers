export const typeDefs = `#graphql
    type Query {
        posts: [Post]
    }

    type Post {
        id: Int
        title: String
        author: String,
        text: String,
        comments: [Comment],
        commentsCount: Int
    }

    type Comment {
        id: Int,
        postId: Int,
        text: String
    }       
`;