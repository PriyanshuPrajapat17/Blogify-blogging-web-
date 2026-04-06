const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');

const Blog = require('./models/blog');

const userRouter = require('./routes/user');
const blogRouter = require('./routes/blog');

const { checkForAuthenticationCookie } = require('./middlewares/authentication');

mongoose.connect("mongodb://127.0.0.1:27017/blogify").then(() => {
    console.log("Connected to MongoDB"); })
const app = express();

app.set('view engine', 'ejs');
app.set("views", path.resolve("./views"));

app.use(express.urlencoded({ extended: true }));                        //This line is used to parse incoming request bodies in a middleware before your handlers, available under the req.body property. It is particularly useful for parsing form data sent through POST requests. The extended: true option allows for rich objects and arrays to be encoded into the URL-encoded format, using the qs library. If you set it to false, it will use the querystring library, which does not support nested objects.

app.use(cookieParser());                                                //This line is used to parse the cookies attached to the client request object. It populates the req.cookies property with an object keyed by the cookie names. This allows you to easily access and manipulate cookies in your Express application.

app.use(checkForAuthenticationCookie("token"));

app.use(express.static(path.resolve("./public")));                      //This line is used to serve static files such as images, CSS files, and JavaScript files from the "public" directory. It allows you to access these files directly through the URL without needing to define specific routes for each file. For example, if you have an image named "logo.png" in the "public" directory, you can access it via http://localhost:3000/logo.png.

app.use("/user", userRouter);
app.use("/blog", blogRouter);

app.get('/', async (req, res) => {
    const allBlogs = await Blog.find({}).sort({ createdAt: -1 });
    res.render("home", {
        user: req.user,
        blogs: allBlogs
    })  })
app.listen(3000, () => { console.log('Server is running on port 3000') });