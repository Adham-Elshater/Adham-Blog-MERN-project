require('dotenv').config();
console.log("JWT SECRET:", process.env.JWT_SECRET);
console.log(">>>> Correct app.js loaded <<<<");

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/users.routes');       
const postRoutes = require('./routes/posts.routes');
const commentRoutes = require('./routes/comments.routes'); 
const errorHandler = require('./middleware/error.middleware');

const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use('/uploads', express.static('uploads')); 

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);     
app.use('/api/posts', postRoutes);
app.use('/api/comments', commentRoutes); 

// يجب أن يكون آخر middleware
app.use(errorHandler);

module.exports = app;
