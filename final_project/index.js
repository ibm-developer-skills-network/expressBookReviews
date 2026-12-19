const express = require('express');
const session = require('express-session');
const jwt = require('jsonwebtoken');
const app = express();
app.locals.secret = require('crypto').randomBytes(32);
app.use(express.json());
app.use('/customer', session({
  secret: app.locals.secret.toString('hex'), resave: false, saveUninitialized: false
}));
app.use('/customer/auth', (req, res, next) => {
  jwt.verify(req.session.token, app.locals.secret, (err, user) => {
    if (err) return res.status(401).json({message: 'Login required'});
    req.username = user.username;
    next();
  });
});
app.use('/customer', require('./router/auth_users').authenticated);
app.use('/', require('./router/general').general);
app.listen(5000);
