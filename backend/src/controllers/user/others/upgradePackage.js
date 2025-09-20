import Approval from '../../../models/approval.model.js';
import User from '../../../models/user.model.js';
import cloudinary from '../../../utils/cloudinary.js';

const streamUpload = (fileBuffer) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder: 'approvals',
            },

            (error, result) => {
                if (error) reject(error);
                else resolve(result);
            }
        );
        stream.end(fileBuffer);
    });
};

const upgradePackage = async (req, res) => {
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
            message: 'Wrong ID provided',
        });
    }

    try {
        const findUser = await User.findById(studentId);
        if (!findUser) {
            return res.status(404).json({
                success: false,
                message: 'User not found',
            });
        }
        const existingRequest = await Approval.findOne({
            user: studentId,
            requestType: 'upgrade',
            status: 'pending',
        });
        if (existingRequest) {
            return res.status(400).json({
                success: false,
                message: 'Upgrade request already pending',
            });
        }

        //if the user does not filled their cred block them
        const requiredFields = [
            'username',
            'first_name',
            'last_name',
            'mobile_no',
            'year',
            'college',
            'department',
        ];

        const missingFields = requiredFields.filter(
            (field) =>
                !findUser.profile?.[field] ||
                findUser.profile[field].trim() === ''
        );

        if (missingFields.length > 0) {
            return res.status(400).json({
                success: false,
                message: `Profile incomplete. Please fill these fields: ${missingFields.join(', ')}`,
            });
        }

        const userPackage = findUser.packages;
        // console.log(userPackage);
        if (userPackage === 'full') {
            return res.status(400).json({
                success: false,
                message: "Can't upgrade package",
            });
        }
        //payment process offline
        // console.log(req);
        //upload a pic
        if (!req.file) {
            return res
                .status(400)
                .json({ success: false, message: 'No image uploaded' });
        }
        // console.log(req.file);
        const uploadedPic = await streamUpload(req.file.buffer);

        const upgradeRequest = await Approval.create({
            image: uploadedPic.secure_url,
            user: studentId,
            requestType: 'upgrade',
        });

        res.status(200).json({
            success: true,
            upgradeRequest,
            message: 'Request Sent waiting for approval',
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message,
        });
    }
    // console.log(userPackage);
};

export default upgradePackage;
