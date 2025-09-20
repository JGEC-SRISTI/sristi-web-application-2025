import passport from 'passport';
import User from '../models/user.model';
import passportGoogle from 'passport-google-oauth20';

const GoogleStrategy = passportGoogle.Strategy;

passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            callbackURL: 'http://localhost:8000/auth/google/callback',
        },
        async (accessToken, refreshToken, profile, done) => {
            try {
                console.log(profile);
                const user = await User.findOne({ googleId: profile.id });
                if (user) {
                    return done(null, user); //passing the user obj to the next middleware
                } else {
                    //craeting a new user
                    const newUser = await User.create({
                        googleId: profile.id,
                        email: profile.email[0].value,
                        'profile.name': profile.displayName,
                        isEmailVerified: true,
                    });

                    return done(null, newUser);
                }
            } catch (error) {
                return done(error, null);
            }
        }
    )
);
