const teamRegister = async (req, res) => {


    // userId and eventId caheck alredy done stored in req.user and req.event

    //get the user id
    //check if he is the participants list if yes donot allow him to create a team
    // check if same team name exists

    try {

        // const isUserInPraticpants=await Event.find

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
