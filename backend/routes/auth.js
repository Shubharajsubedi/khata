import express from "express";
import { login, register, logout, getloggedin } from "../controllers/auth.js";


const router = express.Router();


router.post("/register", register );
router.post("/login", login);
router.post("/logout",logout);
router.get("/getme", getloggedin);

export default router;