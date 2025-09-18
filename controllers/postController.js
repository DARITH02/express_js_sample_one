let posts = [{id: 1, title: "post 1"}, {id: 2, title: "post 2"}, {id: 3, title: "post 3"},];


// @desc Get all posts
// @route GET /api/posts
// @access Public
export const getPost = (req, res, next) => {
    const limit = parseInt(req.query.limit)
    if (!isNaN(limit) && limit > 0) {
        return res.status(200).json(posts.slice(0, limit))
    }
    res.status(200).json(posts);
}

// @desc Get single post
// @route GET /api/posts/:id
// @access Public
export const getPostById = (req, res, next) => {
    const id = parseInt(req.params.id)
    const post = posts.find((el) => el.id === id)

    if (!post) {
        const error = new Error(`A post with the id of ${id} was not found`)
        error.status = 404
        return next(error)
    }
    return res.status(200).json(post)
}

// @desc Create post
// @route POST /api/posts
// @access Public
export const createPost = (req, res, next) => {
    const newPost = {
        id: posts.length + 1, title: req.body.title
    }
    if (!req.body.title) {
        const error = new Error(`Please add a title`)
        error.status = 400
        return next(error);
    }
    posts.push(newPost);
    res.status(201).json(posts);
}


// @update post
// @route PUT /api/posts/:id
// @access Public

export const updatePost = (req, res, next) => {
    const id = parseInt(req.params.id)
    const post = posts.find(el => el.id === id)

    if (!post) {
        const error = new Error(`A post with the id of ${id} was not found`)
        error.status = 404
        return next(error)
    }
    if (req.body.title) {
        post.title = req.body.title

    }
    res.status(200).json(post)
}

// @delete post
// @route DELETE /api/posts/:id
// @access Public

export const deletePost=(req,res,next)=>{
    const id=parseInt(req.params.id)
    const post=posts.findIndex(el=>el.id===id)


    if(!post){
        const error=new Error(`A post with the id of ${id} was not found`)
        error.status=404
        return next(error)
    }

    if(post !== -1){
        posts.slice(0,post);
        return res.status(404).json({msg:`A post with the id of ${id} was delete successfully`})
    }
}
