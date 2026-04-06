const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
    title : {
        type : String,
        required : true
    },
    body:{
        type : String,
        required : true
    },
    coverImageURL : {
        type : String,
        required : false,
    },
    createdBy : {
        type : mongoose.Schema.Types.ObjectId, //“The value stored here is the _id of a document from the user collection.”
        ref : "user",  //same as the name of the model we created in user.js file
    }

},{timestamps : true});

const Blog = mongoose.model("blog",blogSchema);
module.exports = Blog;