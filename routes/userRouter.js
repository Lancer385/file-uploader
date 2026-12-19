import { Router } from "express";
import {
  loginGet,
  logoutGet,
  signupGet,
  signupPost,
} from "../controllers/userController.js";
import { passportAuthenticate } from "../middlewares/passportAuthenticate.js";
import { signupValidation } from "../middlewares/validatorMiddleware.js";

const userRouter = Router();

userRouter.get("/sign-up", signupGet);
userRouter.post("/sign-up", signupValidation, signupPost, passportAuthenticate);
userRouter.get("/log-in", loginGet);
userRouter.post("/log-in", passportAuthenticate);
userRouter.get("/log-out", logoutGet);

export default userRouter;
