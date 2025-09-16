import { account, client, databases } from "@/lib/appwrite";
import { uuidv7 } from "uuidv7";

const registerUser = async ({ name, email, password }: { name: string; email: string; password: string; }) => {

    if (!name || !email || !password) {
        throw new Error("All fields are required");
    }
    if (password.length < 6) {
        throw new Error("Password must be at least 6 characters long");
    }

    try {

        const userId = uuidv7();

        // Create user account
        const user = await account.create(
            userId,
            email,
            password,
            name
        );
        // Create user session
        await account.createEmailPasswordSession(
            email, password
        );

        // Store additional user details in the database
        const userDetails = {
            name,
            email,
            createdAt: new Date().toISOString(),
        };

        await databases.createDocument(
            process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
            process.env.NEXT_PUBLIC_APPWRITE_USERS_COLLECTION_ID!,
            userId,
            userDetails
        );

        return { message: "User registered successfully" };
    } catch (error) {
        throw new Error("Failed to register user");
    }
};

export { registerUser };
