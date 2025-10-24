import { generateTeamAccessCode } from "./team-access-code";

/**
 * Generates a unique team joining code
 * Format: XXXX-XXXX-XXXX-XXXX (4 segments of 4 characters each)
 */
export const generateTeamJoiningCode = (): string => {
    return generateTeamAccessCode({
        length: 16,
        breakpoints: [4, 8, 12]
    });
};

/**
 * Validates the format of a team joining code
 */
export const isValidJoiningCodeFormat = (code: string): boolean => {
    const pattern = /^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
    return pattern.test(code);
};

/**
 * Normalizes a joining code by removing spaces and converting to uppercase
 */
export const normalizeJoiningCode = (code: string): string => {
    return code.replace(/\s/g, '').toUpperCase();
};
