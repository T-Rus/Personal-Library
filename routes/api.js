/*
*
*
*       Complete the API routing below
*       
*       
*/

'use strict';

module.exports = function (app, MyModel) {

  app.route('/api/books')
    .get(function (req, res){
      //response will be array of book objects
      //json res format: [{"_id": bookid, "title": book_title, "commentcount": num_of_comments },...]
      MyModel.find({}, function(err, data) {
        if (err) return console.error(err);
        res.json(data);
      }).select('-__v').select('-comments');
    })
    
    .post(function (req, res){
      let title = req.body.title;
      //response will contain new book object including atleast _id and title
      
      if(req.body.title) {
        let new_book = new MyModel({
          title: req.body.title,
          commentcount: 0,
          comments: []
        });

        new_book.save(function(err, data) {
          if (err) return console.error(err);
          res.json({
            title: data.title,
            _id: data._id
          });
        })
      } else {
        res.send('missing required field title');
      };
      
      
    })
    
    .delete(function(req, res){
      //if successful response will be 'complete delete successful'
      MyModel.deleteMany({}, function(err, data) {
        if (err) return console.error(err);
        res.send('complete delete successful');
      })
    });



  app.route('/api/books/:id')
    .get(function (req, res){
      let bookid = req.params.id;
      //json res format: {"_id": bookid, "title": book_title, "comments": [comment,comment,...]}
      MyModel.findById(bookid, function(err, data) {
        if (err) {
          console.error(err);
          return res.send('no book exists');
        }; 
        if (!data) return res.send('no book exists');
        res.json(data);
      }).select('-__v').select('-commentcount');
    })
    
    .post(function(req, res, next) {
      let bookid = req.params.id;
      MyModel.findByIdAndUpdate(bookid, {
        $inc: { commentcount: 1}
      }, function (err, data) {
        if (err) {
          console.error(err);
          return res.send('no book exists');
        }; 
        if (!data) return res.send('no book exists');
        next();
      });
    }, function(req, res){
      let bookid = req.params.id;
      let comment = req.body.comment;
      //json res format same as .get
      if (!comment) {
        return res.send('missing required field comment')
      };
      MyModel.findByIdAndUpdate(bookid, {
        $push: { comments: comment}
      }, {
        new: true
      }, function (err, data) {
        if (err) return console.error(err);
        res.json(data);
      }).select('-__v').select('-commentcount')
    })
    
    .delete(function(req, res){
      let bookid = req.params.id;
      //if successful response will be 'delete successful'
      MyModel.findByIdAndDelete(bookid, function(err, data) {
        if (err) {
          console.error(err);
          return res.send('no book exists');
        };
        if (!data) return res.send('no book exists');
        res.send('delete successful');
      })
    });
  
};
