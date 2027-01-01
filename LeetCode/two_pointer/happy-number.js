// 202. Happy Number

/**
 * @param {number} n
 * @return {boolean}
 */
var isHappy = function (n) {

    if (n == 1) return true;
    let setVal = new Set();

    let value = getSquare(n);
    while (value > 0) {

        if (value == 1) {
            return true
        }
        const flag = setVal.has(value);
        if (flag) {
            return false
        } else {
            setVal.add(value);
            value = getSquare(value);
        }
    }
};

const getSquare = (num) => {
    let sum = 0;

    while (num > 0) {
        const dig = num % 10;
        sum += (dig * dig)
        num = Math.floor(num / 10);
    }
    return sum
}