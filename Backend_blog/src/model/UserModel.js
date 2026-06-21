import mongoose from "mongoose";
import bcrypt from "bcrypt";


const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },

    password: {
        type: String,
        required: true,
    },

    role: {
        type: String,
        required: true,
        enum: ["Admin", "User"],
    },
    refreshToken: {
        type: String,
        default: "",
    },
})


userSchema.pre("save", async function (next) {
    try {
        if (!this.isModified("password")) return;


        const salt = await bcrypt.genSalt(10);
        console.log(salt);
        this.password = await bcrypt.hash(this.password, salt);
    } catch (error) {
        next(error);
    }
});

userSchema.methods.isValidPassword = async function (password) {
    try {
        return await bcrypt.compare(password, this.password);
    } catch (error) {
        throw new Error(error);
    }
};

export const User = mongoose.model("User", userSchema);
