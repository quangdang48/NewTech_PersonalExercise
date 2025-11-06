const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const methodOverride = require('method-override');
const path = require('path');

const app = express();

mongoose.connect('mongodb://file_service:file_service@localhost:27017/file_service');



app.set('view engine', 'ejs');
app.set('views', './src/views');
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

const User = require('./src/models/User');

// Routes
app.get('/', async (req, res) => {
  const users = await User.find();
  res.render('index.ejs', { users });
});

app.get('/users/new', (req, res) => {
  res.render('new');
});

app.post('/users', async (req, res) => {
  await User.create(req.body);
  res.redirect('/');
});

app.get('/users/:id/edit', async (req, res) => {
  const user = await User.findById(req.params.id);
  res.render('edit', { user });
});

app.put('/users/:id', async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/');
});

app.delete('/users/:id', async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.redirect('/');
});

app.listen(3000, () => console.log('Server running on port 3000'));
