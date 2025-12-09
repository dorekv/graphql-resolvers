export const typeDefs = `#graphql
    type Query {
        posts(oldestFirst: Boolean, count: Int): [Post],
        post(id: [Int!]!): Post,
        comments (ids: [Int!]!): [Comment]
    }

    type Mutation {
        createPost (newPostInput: NewPostInput!): Post,
        editPost (editPostInput: EditPostInput!): Post,
        deletePost (id: Int!): Boolean
    }

    input NewPostInput {
        title: String!,
        author: String!,
        text: String!
    }

    input EditPostInput {
        id: Int!,
        title: String,
        author: String,
        text: String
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
        # postId: Int,
        text: String,
        post: Post
    }       
`;