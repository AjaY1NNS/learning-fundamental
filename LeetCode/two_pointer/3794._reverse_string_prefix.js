//3794. Reverse String Prefix

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var reversePrefix = function(s, k) {
    let left =0;
    let right =k-1;
    let str = [...s]
    for(let i=0;i<Math.round((k-1)/2);i++){
        let temp = str[left];
        str[left] = str[right];
        str[right] = temp;
        left++;
        right--;
    }
    return str.join("");
};

const s = "abcd";
const k = 2;
console.log(reversePrefix(s,k));