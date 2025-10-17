const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')
require('dotenv').config();

const app = express();

app.use(cors())
app.use(express.json())

app.use('/api/jobs',require('./routes/jobs'))
// app.use('/api/applications', require('./routes/applications'));

app.get('/', (req, res) => {
  res.send('API running');
});

module.exports = app;