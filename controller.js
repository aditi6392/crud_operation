const service = require("./service");

const createUser = async (req, res) => {
  try {
    const {name, email} = req.body;
    const result = await service.createUser(req.body); // wait for DB
    res.status(201).json({ message: "User created", data: result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getUser = async (req, res) => {
  try {
    const result = await service.getUser();
    res.status(200).json({ message: "Users fetched", data: result });
  } catch (err) {
    res.json({ error: err.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params; // get id from URL
    const result = await service.updateUser(id,req.body);
    res.status(200).json({ message: "User updated", data: result });
  } catch (err) {
    res.json({ error: err.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const result = await service.deleteUser(req.params.id); // get id from URL
    res.status(200).json({ message: "User deleted", data: result });
  } catch (err) {
    res.json({ error: err.message });
  }
};

module.exports = { createUser, getUser, updateUser, deleteUser };
