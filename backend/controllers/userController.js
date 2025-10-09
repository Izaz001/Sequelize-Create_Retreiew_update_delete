const User = require("../models/userModel");

// CREATE user

// ✅ Controller to handle single and multiple user creation
exports.createUser = async (req, res) => {
  try {
    const data = req.body;
    let users;

    if (Array.isArray(data)) {
      // ✅ Multiple users
      const validUsers = data.map((user) => ({
        name: user.name,
        email: user.email,
        age: user.age,
      }));

      users = await User.bulkCreate(validUsers); // ✅ Sequelize bulk insert
    } else {
      // ✅ Single user
      const { name, email, age } = data;

      if (!name || !email || !age) {
        return res.status(400).json({
          success: false,
          message: "Name, email, and age are required.",
        });
      }

      users = await User.create({ name, email, age });
    }

    res.status(201).json({
      success: true,
      count: Array.isArray(users) ? users.length : 1,
      data: users,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



// READ all users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ single user
exports.getUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE user
exports.updateUser = async (req, res) => {
  try {
    const { name, email, age } = req.body;
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    await user.update({ name, email, age });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE user
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    await user.destroy();
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
