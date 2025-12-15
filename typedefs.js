export const typeDefs = `#graphql
    type Query {
        posts(oldestFirst: Boolean, count: Int): [Post],
        post(id: Int!): Post,
        comments (ids: [Int!]!): [Comment],
        users: [User]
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
        user: User,
        text: String,
        post: Post,
        users (userId: Int): User # need for reference to the child object
    }

    interface User {
        id: Int,
        name: String,
        comment: Comment  # need for reference to the parent object,
        type: UserTypes
    }   

    type BeginnerUser implements User { 
        id: Int,
        name: String,
        comment: Comment,
        type: UserTypes
    }

    type AdvancedUser implements User { 
        id: Int,
        name: String,
        comment: Comment,
        type: UserTypes,
        discout: Float
    }

    type ExpertUser implements User { 
        id: Int,
        name: String,
        comment: Comment,
        type: UserTypes,
        discout: Float,
        specialOffer: Boolean
    }   

    enum UserTypes{
        BEGGINER,
        ADVANCED,
        EXPERT
    }
`;