
const express = require('express');
const axios = require('axios');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;

const public_users = express.Router();

// User registration
public_users.post("/register", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    if (username && password) {
        if (!isValid(username)) {
            users.push({
                username: username,
                password: password
            });

            return res.status(200).json({
                message: "User successfully registered. Now you can login"
            });
        } else {
            return res.status(409).json({
                message: "Username already exists"
            });
        }
    }

    return res.status(400).json({
        message: "Username and password are required"
    });
});

// Task 1: Get all books
public_users.get('/', function (req, res) {
    res.send(JSON.stringify(books, null, 4));
});

// Task 10: Get all books using Axios and async/await
public_users.get('/async', async (req, res) => {
    try {
        const response = await axios.get('http://localhost:8800/');
        res.status(200).json(response.data);
    } catch (error) {
        res.status(500).json({
            message: "Error retrieving books",
            error: error.message
        });
    }
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    res.json(books[isbn]);
});

// Get book details based on author
public_users.get('/author/:author', function (req, res) {
    const author = req.params.author;
    let booksByAuthor = [];

    let keys = Object.keys(books);

    keys.forEach((isbn) => {
        if (books[isbn].author === author) {
            booksByAuthor.push(books[isbn]);
        }
    });

    res.json(booksByAuthor);
});

// Get all books based on title
public_users.get('/title/:title', function (req, res) {
    const title = req.params.title;
    let booksByTitle = [];

    let keys = Object.keys(books);

    keys.forEach((isbn) => {
        if (books[isbn].title === title) {
            booksByTitle.push(books[isbn]);
        }
    });

    res.json(booksByTitle);
});

// Get book review
public_users.get('/review/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    res.json(books[isbn].reviews);
});

module.exports.general = public_users;
