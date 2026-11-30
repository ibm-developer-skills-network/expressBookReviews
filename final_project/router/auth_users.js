const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();

let users = [];

const isValid = (username) => { //returns boolean
    const existingUser = users.findIndex(user => user.username === username);
    return existingUser === -1 ? true : false;
    //write code to check is the username is valid
}

const authenticatedUser = (username, password) => { //returns boolean
    //write code to check if username and password match the one we have in records.
}

//only registered users can login
regd_users.post("/login", (req, res) => {
    const { username, password } = req.body;
    const existingUser = users.find(user => user.username === username);
    if (!existingUser) {
        return res.status(300).json({ message: "Not found this username" });
    }

    if (existingUser.password === password) {
        const token = jwt.sign({ user: existingUser }, "accessToken", { expiresIn: 60 * 60 })
        req.session.authorization = { token, username };
        return res.status(300).json({ message: "User logged in successfully" });
    }
    //Write your code here
    return res.status(300).json({ message: "Invalid Login. Check username and password" });
});

// Add a book review
regd_users.put("/auth/review/:isbn", (req, res) => {
    const { isbn } = req.params;
    const { review } = req.query;
    const { username } = req.session.authorization;
    if (!review) {
        return res.status(203).json({ message: "Review is empty" })
    }

    const existingReview = Object.keys(books[isbn].reviews).find(review => review.username === username);
    if (!existingReview) {
        const newReviews = { username, review }
        books[isbn].review = { ...books[isbn].review, newReviews }
    }    
    books[isbn].reviews = { ...books[isbn].reviews,[username]:review }
    //Write your code here
    return res.status(300).json({ message: "Added new review", book: books[isbn] });
});
regd_users.delete("/auth/review/:isbn", (req, res) => {
    
})

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
