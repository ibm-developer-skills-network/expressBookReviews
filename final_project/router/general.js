const router = require('express').Router();
const books = require('./booksdb');
const {users} = require('./auth_users');

router.post('/register', (req, res) => {
  const {username, password} = req.body;
  if (typeof username !== 'string' || !username.trim() || username === '__proto__' ||
      typeof password !== 'string' || !password) return res.sendStatus(400);
  if (users.has(username)) return res.status(409).json({message: 'Username taken'});
  users.set(username, password);
  res.status(201).json({message: 'User successfully registered'});
});

router.get('/', (req, res) => res.json(books));
router.get('/isbn/:isbn', (req, res) => {
  const book = books[req.params.isbn];
  if (!book?.reviews) return res.sendStatus(404);
  res.json(book);
});
for (const field of ['author', 'title']) {
  router.get('/' + field + '/:value', (req, res) => {
    const value = req.params.value.toLowerCase();
    res.json(Object.fromEntries(Object.entries(books).filter(
      ([isbn, book]) => book[field].toLowerCase() === value
    )));
  });
}
router.get('/review/:isbn', (req, res) => {
  const reviews = books[req.params.isbn]?.reviews;
  if (!reviews) return res.sendStatus(404);
  res.json(reviews);
});

module.exports.general = router;

if (require.main === module) {
  const axios = require('axios');
  const url = 'http://127.0.0.1:5000';
  async function getAllBooks() {
    return (await axios.get(url + '/')).data;
  }
  function getBooksByISBN(isbn) {
    return axios.get(url + '/isbn/' + encodeURIComponent(isbn)).then(r => r.data);
  }
  function getBooksByAuthor(author) {
    return axios.get(url + '/author/' + encodeURIComponent(author)).then(r => r.data);
  }
  function getBooksByTitle(title) {
    return axios.get(url + '/title/' + encodeURIComponent(title)).then(r => r.data);
  }
  Promise.all([getAllBooks(), getBooksByISBN(1), getBooksByAuthor('Unknown'),
    getBooksByTitle('Things Fall Apart')]).then(console.log).catch(console.error);
}
