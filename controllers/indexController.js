import { hash } from "bcryptjs";
import { signupUser } from "../db/queries.js";

async function indexGet(req, res) {
  res.render("index", { user: req.user });
}

async function signupGet(req, res) {
  res.render("sign-up");
}

async function signupPost(req, res, next) {
  const hashedPassword = await hash(req.body.password, 10);
  try {
    await signupUser(req.body.username, hashedPassword);
    return next();
  } catch (err) {
    return next(err);
  }
}

async function logoutGet(req, res, next) {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    res.redirect("/");
  });
}
async function loginGet(req, res) {
  const messages = req.session.messages || [];
  res.render("log-in", { errorMessage: messages });
}

export { indexGet, loginGet, logoutGet, signupGet, signupPost };
