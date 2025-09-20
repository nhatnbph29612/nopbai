"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}
console.log(sum(1, 2, 3));
//# sourceMappingURL=main.js.map