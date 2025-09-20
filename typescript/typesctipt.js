"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function chuViVaDienTich(chieurong, chieudai) {
    const chuvi = (chieurong + chieudai) * 2;
    const dientich = chieudai * chieurong;
    return { chuvi, dientich };
}
const a = chuViVaDienTich(3, 4);
console.log("chu vi là: ", a.chuvi);
console.log("dien tich là: ", a.dientich);
//# sourceMappingURL=typesctipt.js.map