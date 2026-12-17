/* template for passport.js file
import { Strategy as LocalStrategy } from "passport-local";

import passport from "passport";

passport.use(
  new LocalStrategy(async (username, password, done) => {
    try {
      // queries got here
    } catch (err) {
      return done(err);
    }
  }),
);

passport.serializeUser((user, done) => {
  done(null, // user id);
});

passport.deserializeUser(async (id, done) => {
  try {
    // query goes here
  } catch (err) {
    done(err);
  }
});
*/
