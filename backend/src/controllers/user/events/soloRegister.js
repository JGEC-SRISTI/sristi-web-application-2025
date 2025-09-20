const soloRegister = async (req, res) => {

// checks done through college middleware 
// if passed proceed the user can take in a single event by considering if  
// they have the event id in their billing id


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

export default soloRegister;
