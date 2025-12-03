import express from "express"
import { logInController, logOutController, signUpController } from "../controllers/authController.js";

const router = express.Router();

router.get(("/signup") ,signUpController)

router.get(("/login") ,logInController)

router.get(("/logout") ,logOutController)

export default router;