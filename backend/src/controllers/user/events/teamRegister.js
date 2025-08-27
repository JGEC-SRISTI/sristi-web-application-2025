const teamRegister = async (req, res) => {
    try {
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message,
        });
    }
};

export default teamRegister;
