// import { ID, Messaging } from "appwrite";
// import { account, client } from "./appwrite";
// const messaging = new Messaging(client);

import axios from "axios";

const sendOTPEmail = async (email: string, otp: string) => {
    try {
        const response = await axios.post(
            "/api/v1/messaging",
            {
                to: [email],
                subject: "Your OTP Code",
                text: `Your OTP code is: ${otp}`,
                html: `<p>Your OTP code is: <strong>${otp}</strong></p>`,
                campaign: true
            }
        );
        console.log("OTP email sent successfully :", response.data.message);
    } catch (error) {
        console.error("Error sending OTP email:", error);
    }
};

export { sendOTPEmail };
