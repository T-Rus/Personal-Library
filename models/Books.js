const mongoose = require('mongoose');

let Book;

let bookSchema = mongoose.Schema({
    title: String,
    commentcount: Number,
    comments: Array
});

Book = mongoose.model('Book', bookSchema);

module.exports = Book;