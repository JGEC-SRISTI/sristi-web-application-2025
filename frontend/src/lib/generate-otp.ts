export const generateOtp = (): string => {
    const otp = Math.random().toString(36).toUpperCase().substring(2, 10);
    return otp;
};
