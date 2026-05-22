const express = require('express');

const app = express();

app.use(express.json());

app.use(express.static('public'));

let tasks = [];

app.post('/add', (req, res) => {

   tasks.push(req.body.title);

   console.log(tasks);

   res.json({
      success: true
   });
});

app.listen(5000, '0.0.0.0', () => {
   console.log("Server Started");
});