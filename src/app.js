const express = require('express');
const app = express();

app.use('/', (req, res, next) => {
  res.send({
    message: 'started',
    status: 200,
    data: 'Hello World',
  });
});

module.exports = app;
