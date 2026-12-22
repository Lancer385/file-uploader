import { Router } from "express";
import {
  loginGet,
  logoutGet,
  signupGet,
  signupPost,
} from "../controllers/userController.js";
import { passportAuthenticate } from "../middlewares/passportAuthenticate.js";
import { signupValidation } from "../middlewares/validatorMiddleware.js";
import { alreadyAuthenticated } from "../middlewares/authCheck.js";

const userRouter = Router();

userRouter.get("/sign-up", alreadyAuthenticated, signupGet);
userRouter.post(
  "/sign-up",
  alreadyAuthenticated,
  signupValidation,
  signupPost,
  passportAuthenticate,
);
userRouter.get("/log-in", alreadyAuthenticated, loginGet);
userRouter.post("/log-in", passportAuthenticate);
userRouter.get("/log-out", logoutGet);

export default userRouter;
