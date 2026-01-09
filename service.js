const User = require("./model"); 

const createUser = async (data) => {
  const user = new User(data);
  return await user.save();
};

const getUser = async () => {
  return await User.find();
};

const updateUser = async (id, data) => {
  return await User.findByIdAndUpdate(id, data, { new: true });
};

const deleteUser = async (id) => {
  return await User.findByIdAndDelete(id);
};

module.exports = { createUser, getUser, updateUser, deleteUser };
