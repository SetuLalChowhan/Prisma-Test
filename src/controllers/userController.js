const prisma = require('../config/db');

exports.getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      include: { posts: true }
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createUser = async (req, res) => {
  const { email, name, password } = req.body;

  try {
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return res.status(400).json({
        error: "Email already exists"
      });
    }

    const newUser = await prisma.user.create({
      data: { email, name, password }
    });

    res.status(201).json(newUser);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};
