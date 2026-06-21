import express from "express";
import { createUser, loginUser } from "../controller/UserController.js";


const router = express.Router();

router.post("/create-user", createUser);
router.post("/login-user", loginUser);


export { router as userRouter };