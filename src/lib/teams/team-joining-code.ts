const generateTeamJoiningCode = (): string => {
    let res: string = '';
    const length = 16;
    for (let i = 0; i < (length / 4); i++) {
        res += Math.random().toString(36).substring(2, 6).toUpperCase();
        if (i !== (length / 4) - 1) res += '-';
    }
    return res;
}

export { generateTeamJoiningCode };
