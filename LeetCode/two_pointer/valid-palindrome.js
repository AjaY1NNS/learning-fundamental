// 125. Valid Palindrome

/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
 if(!s) return true;
    s = s.replace(/[^a-z0-9]/gi, "").toLowerCase();
    let left =0, right = s.length-1;
    for(let i=0;i< Math.round(s.length/2);i++){
        if(s[left] != s[right]){
            return false
        }else{
            left++;
            right--;
        }
    }
    return true
};