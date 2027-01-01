// 1844. Replace All Digits with Characters

/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function(s) {

    const strArr = [...s];
    let newStr =""

    for(let i=0;i<s.length;i=i+2){
        const newChar = nextChar(strArr[i],Number(strArr[i+1]))
        newStr = newStr + strArr[i] + newChar
    }
    return newStr;
    
};

const letters = 'abcdefghijklmnopqrstuvwxyz'
const albhabets = [...letters];

const nextChar = (char, postion) =>{

    if(!char){
        return ""
    }

    if(isNaN(postion)){
        return ""
    }

    const index = albhabets.findIndex((a)=>(a.toLowerCase() === char.toLowerCase()))
    const nextValue = index + postion;

    return albhabets[nextValue]

}
