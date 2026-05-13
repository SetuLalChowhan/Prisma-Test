const prisma = require('../config/db');

exports.getAllPosts = async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      include: { author: true }
    });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createPost = async (req, res) => {
  const { title, content, authorId } = req.body;
  try {
    const newPost = await prisma.post.create({
      data: { 
        title, 
        content, 
        author: { connect: { id: authorId } }
      },
    });
    res.json(newPost);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
