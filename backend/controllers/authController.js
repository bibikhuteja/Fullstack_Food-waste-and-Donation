
const User = require("../models/user");
const bcrypt = require("bcryptjs");

// User Registration
const registerUser = async (req, res) => {
    try {
        const { name, email, password, phone, address, role } = req.body;

        // Check required fields
        if (!name || !email || !password || !phone || !address || !role) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        // Check valid role
        if (!["donor", "receiver"].includes(role)) {
            return res.status(400).json({
                message: "Invalid user role"
            });
        }

        // Check existing user
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            phone,
            address,
            role
        });

        // Save user in database
        await newUser.save();

        res.status(201).json({
            message: "Registration successful",
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Registration failed",
            error: error.message
        });
    }
};

module.exports = { registerUser };
