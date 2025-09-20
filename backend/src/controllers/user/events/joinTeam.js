const joinTeam = async (req, res) => {
    

// if user is already in one team can not join another  team
// check  if the team exceeds the team size
// check if the user is eligibke to take part in the event(full payment or half payment)
// ...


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

export default joinTeam;
