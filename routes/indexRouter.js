import { Router } from "express";
import {
  indexGet,
  loginGet,
  logoutGet,
  signupGet,
  signupPost,
} from "../controllers/indexController.js";
import { passportAuthenticate } from "../middlewares/passportAuthenticate.js";
import { signupValidation } from "../middlewares/validatorMiddleware.js";

const indexRouter = Router();

indexRouter.get("/", indexGet);
indexRouter.get("/sign-up", signupGet);

indexRouter.post(
  "/sign-up",
  signupValidation,
  signupPost,
  passportAuthenticate,
);
indexRouter.get("/log-in", loginGet);
indexRouter.post("/log-in", passportAuthenticate);
indexRouter.get("/log-out", logoutGet);

export default indexRouter;
