function countCharacter(str: string, char: string): number {
    if (char.length !== 1) {
        throw new Error("Second argument must be a single character");
    }
    return str.split("").filter(c => c === char).length;
}

