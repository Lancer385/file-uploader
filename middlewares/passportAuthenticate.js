import passport from "passport";

export const passportAuthenticate = passport.authenticate("local", {
  successRedirect: "/myfiles",
  failureRedirect: "/auth/log-in",
  failureMessage: true,
});
