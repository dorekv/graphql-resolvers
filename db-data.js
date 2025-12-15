const posts = [
    { id: 1, title: "Post #1", author: "Author of Post #1", text: "A short reflection on how small ideas can grow into something meaningful." },
    { id: 2, title: "Post #2", author: "Author of Post #2", text: "Exploring why curiosity remains the strongest motivator for learning and discovery." },
    { id: 3, title: "Post #3", author: "Author of Post #3", text: "A quick note about the importance of taking breaks during long creative sessions." },
    { id: 4, title: "Post #4", author: "Author of Post #4", text: "Thoughts on how simple habits can transform your daily routine over time." },
    { id: 5, title: "Post #5", author: "Author of Post #5", text: "A brief idea on finding inspiration in everyday moments and ordinary places." }
];

const users = [
    { id: 1, name: "Alice", type: "EXPERT" },
    { id: 2, name: "Bob", type: "ADVANCED" },
    { id: 3, name: "Charlie", type: "BEGGINER" }
];

const comments = [
    { id: 1, postId: 1, userId: 1, text: "Great insights on small ideas!" },
    { id: 2, postId: 1, userId: 2, text: "I completely agree with your perspective." },
    { id: 3, postId: 2, userId: 3, text: "Curiosity truly is a powerful motivator." },    
    { id: 4, postId: 4, userId: 1, text: "Simple habits can truly shape our routines." },
    { id: 5, postId: 5, userId: 2, text: "Inspiration hides in everyday moments." },
    { id: 6, postId: 1, userId: 3, text: "This point about growth is very motivating." },
    { id: 7, postId: 2, userId: 1, text: "Curiosity often leads to unexpected discoveries." },
    { id: 8, postId: 3, userId: 2, text: "Breaks keep the mind fresh and focused." },
    { id: 9, postId: 4, userId: 3, text: "Daily habits define long-term success." },
    { id: 10, postId: 5, userId: 1, text: "Finding beauty in the ordinary is a skill." },
    { id: 11, postId: 1, userId: 2, text: "Small ideas can become powerful projects." },
    { id: 12, postId: 2, userId: 3, text: "Your curiosity theme really resonates." },
    { id: 13, postId: 3, userId: 1, text: "Short pauses help spark creativity." },
    { id: 14, postId: 4, userId: 2, text: "Routine improvements make life easier." },
    { id: 15, postId: 5, userId: 3, text: "Everyday life offers endless inspiration." },
    { id: 16, postId: 1, userId: 1, text: "The concept is simple yet profound." },
    { id: 17, postId: 2, userId: 2, text: "Curious minds keep the world moving forward." },
    { id: 18, postId: 3, userId: 3, text: "Stepping away helps solve tough problems." },
    { id: 19, postId: 4, userId: 1, text: "Formation of habits starts with small steps." },
    { id: 20, postId: 5, userId: 2, text: "Ordinary places often spark great ideas." }  
];

export { posts, users, comments };