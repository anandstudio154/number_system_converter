const num = document.getElementById("num");
const initial = document.getElementById("initial");
const final = document.getElementById("final");
const result = document.getElementById("result");
const convert = document.getElementById("convert");

function baseChange(num, base1, base2) {
    base1 = parseInt(base1, 10);
    base2 = parseInt(base2, 10);
    let decimal = "";
    let number = num.toUpperCase();
    if (base1 === 10) {
        decimal = number
    }
    else {
        let [integer, fraction = ""] = number.split(".");
        integer = parseInt(integer, 10);
        fraction = parseFloat("."+fraction, 10);
        decimal = 0;
        let power = 0;
        while (integer > 0) {
            decimal += integer % 10 * (base1 ** power)
            integer = Math.floor(integer / 10);
            power += 1
            console.log(decimal)
        }
        power = -1;
        while(fraction){
            fraction *= 10;
            decimal += Math.floor(fraction)*(base1**power);
            power -= 1;
            fraction = fraction-Math.floor(fraction);
        }
    }
    return decimal
    
}
convert.addEventListener("click", function () {
    result.textContent = baseChange(num.value, initial.value, final.value);
})