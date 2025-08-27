import User from '../../models/user.model.js';

const studentProfile = async (req, res) => {
    const { studentId } = req.params;
    if (!studentId) {
        return res.status(400).json({
            success: false,
            message: 'No params Provided',
        });
    }
    if (studentId !== req.student.id.toString()) {
        return res.status(403).json({
            success: false,
            message: 'Bhag bsdk!',
        });
    }
    try {
        const findUser = await User.findById(studentId);
        if (!findUser) {
            return res.succes(404).json({
                success: false,
                message: 'Toke to ami  DB te khuje pacchi na',
            });
        }
        res.status(200).json({
            succes: true,
            message: `Welcome user ${findUser.username}, ai ne tr data`,
            data: {
                id: findUser.id,
                username: findUser.username,
                email: findUser.email,
                mobile_no: findUser.mobile_no,
                year: findUser.year,
                college: findUser.college,
                department: findUser.department,
                billing_id: findUser.billing_id,
            },
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message,
        });
    }
};

export default studentProfile;
