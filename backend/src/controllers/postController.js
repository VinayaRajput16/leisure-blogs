import AppError from "../middlewares/AppError.js";
import Post from "../models/Posts.js";

const createPost = async (req, res, next) => {
    try {
        const { title, tags, content } = req.body;

        if (content.length < 200) {
            return next(new AppError("Content must be at least 200 characters long", 400));
        }

        const newPost = await Post.create({ title, tags, content });
        res.status(201).json({
            message: "Post created.",
            post: newPost
        });

    } catch (err) {
        next(err);
    }
};

const fetchPosts = async (req, res, next) => {
    try {
        const posts = await Post.find();

        if (!posts || posts.length === 0) {
            return res.json({ message: "No post created yet." });
        }

        res.status(200).json({
            message:"Successfully fetched all posts.",
            posts: posts
        });

    } catch (err) {
        next(err);
    }
};

const deletePost = async (req, res, next) =>{
    try{
        const post = await Post.findById(req.params.id);

        if(!post){
            return next(new AppError("Post does not exist.", 404))
        }

        await Post.findByIdAndDelete(req.params.id);
        res.status(200).json({message: "Post deleted successfully."});

    }catch(err){
        next(err);
    }
};

const getPost = async (req, res, next)=>{
    try{
        const post = await Post.findById(req.params.id);

        if(!post){
            return next(new AppError("Post not found.", 404))
        }

        res.status(200).json({
            message:"Successfully fetched post.",
            post: post
        });

    }catch(err){
        next(err);
    }
};

const updatePost = async (req, res, next) => {
  try {
    const changes = req.body; 
    
    if (!changes || Object.keys(changes).length === 0) {
      return next(new AppError("No changes provided.", 400));
    }

    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      changes,
      { new: true, runValidators: true }
    );

    if (!updatedPost) {
      return next(new AppError("Post not found.", 404));
    }

    res.status(200).json({
      message: "Successfully updated.",
      post: updatedPost
    });
  } catch (err) {
    next(err);
  }
};


export { createPost, fetchPosts, deletePost, getPost, updatePost };
