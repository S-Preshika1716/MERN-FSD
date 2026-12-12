const User = require("../model/userSchema");
const registerUser = async (userData) => {
  // Do not accept a role from public registration
  const user = new User({
    name: userData.name,
    email: userData.email,
    password: userData.password,
    age: userData.age,
    role: "USER"
  });
  return await user.save();
};
const loginUser = async (email, password) => {
  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    const error = new Error("User not found with this email");
    error.statusCode = 404;
    throw error;
  }
  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    const error = new Error("Incorrect password");
    error.statusCode = 401;
    throw error;
  }
  return user;
};
module.exports = { registerUser, loginUser };
