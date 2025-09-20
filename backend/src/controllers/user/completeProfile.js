import User from '../../models/user.model.js';

const completeProfile = async (req, res) => {
    const {
        username,
        first_name,
        last_name,
        mobile_no,
        year,
        college,
        department,
        packages,
        paymentPlan,
    } = req.body;
    const userId = req.student.id;
    // console.log(userId);
    const PACKAGE_COSTS = {
        full: 1000,
        half: 500,
    };

    try {
        const user = await User.findById(userId);
        console.log(user);
        if (!user) {
            // No need to check isEmailVerified as Google handles it
            return res.status(404).json({ message: 'User not found.' });
        }

        // Update profile details that weren't provided by Google
        user.profile.username = username;
        user.profile.first_name = first_name;
        user.profile.last_name = last_name;
        user.profile.mobile_no = mobile_no;
        user.profile.year = year;
        user.profile.college = college;
        user.profile.department = department;

        user.packages = packages;
        user.paymentPlan = paymentPlan;
        // console.log(PACKAGE_COSTS[packages]);
        // user.paymentDetails.totalAmountDue = PACKAGE_COSTS[packages];

        await user.save();
        res.status(200).json({
            success: true,
            message: 'Profile updated successfully. Please proceed to payment.',
            user: {
                // _id: user.id,
                email: user.email,
                profile: user.profile,
                college: user.college,
                packages: user.packages,
                paymentPlan: user.paymentPlan,
            },
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

export default completeProfile;
