"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function countCharacter(str, char) {
    if (char.length !== 1) {
        throw new Error("Second argument must be a single character");
    }
    return str.split("").filter(c => c === char).length;
}
//# sourceMappingURL=bai2.js.map