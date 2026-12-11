
const User=require("../models/User");
const createUser=async (req, res) => {
    try{
        const { name, email, age, role } = req.body;
        const user = new User({name,email,age,role});
        await user.save();
        res.status(201).json({
            message: "User created successfully",user
        });

    }catch(error){
        res.status(500).json({ message:error.message});
    }
};

const getUsers=async (req, res) => {
    try{
        const users = await User.find();
        res.status(200).json(users);
    }catch(error) {
        res.status(500).json({ message: error.message });
    }
};

const updateUsers=async(req, res) => {
    try{
        const user=await User.findByIdAndUpdate(req.params.id,req.body,{ new: true, runValidators: true }
        );

        if(!user){
            return res.status(404).json({message: "User not found"}
            );
        }
        res.status(200).json({message: "User updated successfully",user});

    }catch (error){
        res.status(500).json({ message: error.message });
    }
};

const deleteUser=async (req, res) => {
    try {
        const user=await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({message: "User not found"}
            );
        }
        res.status(200).json({ message: "User deleted successfully"}
        );

    }catch(error){
        res.status(500).json({ message: error.message });
    }
};
module.exports = {createUser,getUsers,updateUsers,deleteUser};

