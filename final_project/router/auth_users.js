const router = require('express').Router();
const jwt = require('jsonwebtoken');
const books = require('./booksdb');
const users = new Map();

router.post('/login', (req, res) => {
  const {username, password} = req.body;
  if (!users.has(username) || users.get(username) !== password)
    return res.status(401).json({message: 'Invalid credentials'});
  req.session.token = jwt.sign({username}, req.app.locals.secret, {expiresIn: '1h'});
  res.json({message: 'Login successful'});
});

router.put('/auth/review/:isbn', (req, res) => {
  const reviews = books[req.params.isbn]?.reviews;
  if (!reviews) return res.sendStatus(404);
  const review = req.query.review || req.body.review;
  if (typeof review !== 'string' || !review.trim()) return res.sendStatus(400);
  reviews[req.username] = review;
  res.json({message: 'Review added or updated successfully', reviews});
});

router.delete('/auth/review/:isbn', (req, res) => {
  const reviews = books[req.params.isbn]?.reviews;
  if (!reviews || !Object.hasOwn(reviews, req.username)) return res.sendStatus(404);
  delete reviews[req.username];
  res.json({message: 'Review deleted successfully'});
});

module.exports = {authenticated: router, users};
