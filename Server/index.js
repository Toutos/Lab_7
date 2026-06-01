const { resolve } = require('path');
require('dotenv').config({ path: resolve(__dirname, '../.env') });

const express = require('express');
const cors = require('cors');

const { getUsers, getCurrentUser } = require('./controllers/UserController');
const { login } = require('./controllers/LoginController');

const app = express();
const PORT = process.env.PORT || 3010;

app.use(cors());
app.use(express.json());

app.get('/api/users', getUsers);
app.get('/api/users/current/:recordId', getCurrentUser);
app.post('/api/auth/login', login);

app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});
