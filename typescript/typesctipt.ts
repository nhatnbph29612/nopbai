function chuViVaDienTich(chieurong:number,chieudai:number){
    const chuvi = (chieurong+chieudai)*2
    const dientich = chieudai*chieurong
    return {chuvi,dientich};
}

const a = chuViVaDienTich(3,4);
console.log("chu vi là: ",a.chuvi)
console.log("dien tich là: ",a.dientich)
