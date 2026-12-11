
const express = require("express");
const router = express.Router();
const {createUser,getUsers,updateUsers,deleteUser}=require("../controllers/userController");
router.post("/create", validateUser,createUser);
router.get("/", getUsers);
router.put("/:id", updateUsers);
router.delete("/:id", deleteUser);
module.exports = router;
