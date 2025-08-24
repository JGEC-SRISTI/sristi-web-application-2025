import mongoose from 'mongoose';

const connectToDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI).then(
            () => {
                console.log('Connected To DB');
            },
            {
                useNewUrlParser: true,
                useUnifiedTopology: true,
            }
        );
    } catch (error) {
        console.error('Could not connect to MongoDB:', error.message);
    }
};

export default connectToDB;
