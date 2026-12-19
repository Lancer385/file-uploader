import passport from "passport";

export const passportAuthenticate = passport.authenticate("local", {
  successRedirect: "/",
  failureRedirect: "/auth/log-in",
  failureMessage: true,
});
