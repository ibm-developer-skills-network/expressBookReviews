const express = require('express');
let books = require("./booksdb.js");
const axios = require('axios');
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req, res) => {
    const { username, password } = req.body;
    if (isValid(username)) {
        const newUser = { username, password }
        users.push(newUser)
        return res.status(300).json({ message: `${username} registered successfully` });
    }
    //Write your code here
    return res.status(300).json({ message: "This username is invalid" });
});

// Get the book list available in the shop
public_users.get('/', async function (req, res) {
    //Write your code here
    const getbooks = new Promise((resolve, reject) => {
        resolve(books);
    })
    const allbooks = await getbooks;
    return res.status(300).json({ message: "Get all books", books: allbooks });
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn', async function (req, res) {
    const { isbn } = req.params;
    const getbook = new Promise((resolve, reject) => {
        resolve(books[isbn]);
    })
    const book = await getbook;
    //Write your code here
    return res.status(300).json({ message: "Get book by ISBN", book });
});

// Get book details based on author
public_users.get('/author/:author', async function (req, res) {
    //Write your code here
    const { author } = req.params;
    const getbooks = new Promise((resolve, reject) => {
        const filteredBooks = [];
        for (const book in books) {
            if (books[book].author.toLowerCase() === author.replace("_", " ").toLowerCase()) {
                filteredBooks.push(books[book]);
            }
        }
        if (filteredBooks.length > 0) {
            resolve(filteredBooks);
        } else {
            reject("Author not found")
        }
    })
    const filteredBooks = await getbooks;
    if (filteredBooks.length > 0) {
        return res.status(300).json({ message: "Get books by author", books: filteredBooks });
    }
    return res.status(300).json({ message: "Not found this author" });

});

// Get all books based on title
public_users.get('/title/:title',async function (req, res) {
    const { title } = req.params;
    const getbookbyTitle = new Promise((resolve, reject) => {
        const filteredBooks = [];
        for (const book in books) {
            if (books[book].title.toLowerCase() === title.replaceAll("_", " ").toLowerCase()) {
                filteredBooks.push(books[book]);
            }
        }
        if (filteredBooks.length > 0) {
            resolve(filteredBooks);
        }
        else{reject("Not found this title")}
    })

    const filteredBooks = await getbookbyTitle;    
    return res.status(300).json({ message: "Get books by title", books: filteredBooks });

});

//  Get book review
public_users.get('/review/:isbn', function (req, res) {
    //Write your code here
    const { isbn } = req.params;
    const book = books[isbn]
    const reviews = book.reviews;
    if (Object.keys(reviews).length === 0) {

        return res.status(300).json({ message: "No reviews found for this book." });
    } else {
        return res.status(300).json({ message: "Get book review", reviews })
    }
});

module.exports.general = public_users;
