import { body, validationResult } from "express-validator";
import "dotenv/config";

const validateSignupInput = [
  body("username")
    .trim()
    .notEmpty()
    .withMessage("Username can not be empty.")
    .bail()
    .isLength({ min: 3, max: 23 })
    .withMessage("Username must be between 3 and 23 characters.")
    .isAlphanumeric()
    .withMessage("Username can only contain letters and numbers."),
  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters long")
    .bail()
    .isStrongPassword({
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    })
    .withMessage(
      "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character",
    ),
];

function validateSignupResult(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).render("sign-up", {
      errors: errors.array(),
    });
  }
  next();
}

export const signupValidation = [validateSignupInput, validateSignupResult];
