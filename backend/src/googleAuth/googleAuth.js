import passport from 'passport';
import jwt from 'jsonwebtoken';
if (!process.env.SECRET) {
    throw new Error('JWT SECRET not defined in environment variables');
}

export const googleAuth = passport.authenticate('google', {
    scope: ['profile', 'email'],
});

export const googleAuthCallback = (req, res, next) => {
    passport.authenticate('google', { session: false }, (err, user, info) => {
        // ${forntend-url}/login?error=${reason} to show the error
        if (err) {
            console.error('Google Auth Error:', err || info);
            return res.redirect(
                `${process.env.FRONTEND_URL}/login?error=auth_failed`
            );
        }
        if (!user) {
            return res.redirect(
                `${process.env.FRONTEND_URL}/login?error=no_user`
            );
        }

        //auth success
        const token = jwt.sign(
            {
                id: user._id,
            },
            process.env.SECRET,
            { expiresIn: '7d' }
        );

        res.cookie('userAuthToken', token, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000,
            sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
            path: '/',
            secure: process.env.NODE_ENV === 'production',
        });

        //checking if the user need to complete their profile
        const needsProfileCompletion =
            !user?.profile.college || !user?.package || user.package === 'none';
        const redirectUrl = `${process.env.FRONTEND_URL}/auth-callback?needsProfile=${needsProfileCompletion}`;
        res.redirect(redirectUrl);
    })(req, res, next);
};
