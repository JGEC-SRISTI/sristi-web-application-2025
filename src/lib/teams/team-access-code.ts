const generateTeamAccessCode = (
    { length, breakpoints }: { length: number; breakpoints: number[] }
): string => {
    const b_points = Array.from(new Set([...breakpoints, 0, length]))
        .filter(n => n >= 0 && n <= length)
        .sort((a, b) => a - b);

    const code = Array.from({ length }, () =>
        Math.floor(Math.random() * 36).toString(36)
    ).join("").toUpperCase();

    const segments: string[] = [];

    for (let i = 0; i < b_points.length - 1; i++)
        segments.push(code.substring(b_points[i], b_points[i + 1]));

    return segments.join("-");
};

export { generateTeamAccessCode };
