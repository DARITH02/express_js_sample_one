import  express from 'express';
const router = express.Router();
import {updatePost,deletePost,
    createPost
    , getPost, getPostById} from '../controllers/postController.js';


// get all posts
router.get("/", getPost);

// get single post
router.get("/:id",getPostById);

//create post
router.post("/", createPost);

//update post
router.put("/:id", updatePost);

//delete post
router.delete('/:id', deletePost)



export default router;






// const logger = (req, res, next) => {
//   console.log(
//     `${req.method} ${req.protocol}://${req.get("host")}${req.originalUrl}`
//   );
//   next();
// };

// // res.sendFile(path.join(__dirname, "public", "index.html"));
// console.log(req.query);
// const limit = parseInt(req.query.limit);
// if (!isNaN(limit) && limit > 0) {
//   // const error = new Error(`rror`);
//   return res.status(200).json(posts.slice(0, limit));
//   // return next(error);
// }
// res.status(200).json(posts);
// });

// get single post
// router.get("/:id", (req, res, next) => {
//   // console.log(req.params.id);
//   // res.json(req.params.id);
//   const id = parseInt(req.params.id);
//   const post = posts.find((e) => e.id === id);
//
//   if (!post) {
//     const error = new Error(`A post with the id of ${id} was not found!`);
//     // error.status = 404;
//     return next(error);
//     // return res
//     //   .status(404)
//     //   .json({ msg: `A post with the id of ${id} was not found!.` });
//   }
//   res.status(200).json(post);
// });

// router.post("/", (req, res) => {
//   // console.log(req.body);
//
//   const newPost = {
//     id: posts.length + 1,
//     title: req.body.title,
//   };
//   if (!newPost.title) {
//     return res.status(400).json({ msg: `Please include a title!.` });
//   }
//   posts.push(newPost);
//   res.status(201).json(posts);
// });
//
// router.put("/:id", (req, res) => {
//   const id = parseFloat(req.params.id);
//   const post = posts.find((e) => e.id === parseInt(id));
//
//   if (!post) {
//     return res.status(400).json({ msg: `A post with ${id}was not found!` });
//   }
//   post.title = req.body.title;
//   res.status(201).json(post);
// });

// module.exports = router;
