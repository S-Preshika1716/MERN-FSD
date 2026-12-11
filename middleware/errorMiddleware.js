
const validateUser=(req, res, next) => {
    const{ name, email, password, age } = req.body;
    if (!name || !email || !password || age === undefined) {
        return res.status(400).json({message: "All fields are required"}
        );
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({message:"Invalid email format"}
        );
    }

    const passwordRegex =/^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9\s])(?=\S+$).{8,}$/;
    if (!passwordRegex.test(password)) {
        return res.status(400).json({
            message: "Password must contain at least 8 characters, one uppercase, one lowercase and one special character"}
        );
    }
    if (!Number.isInteger(Number(age)) || Number(age) <= 18) {
        return res.status(400).json({message: "Age must be greater than 18"}
        );
    }

    next();
};
module.exports = {validateUser};

