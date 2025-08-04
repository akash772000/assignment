const express = require('express');
const ejs = require('ejs');
const app = express();

app.set("view engine", 'ejs');
app.set('views', 'views');

//create a static folter

app.use(express.static('public'))

const HomeRoute=require('./app/router/homeRoute')
app.use(HomeRoute)

const port = 3008;
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
