//3884. First Matching Character From Both Ends

/**
 * @param {string} s
 * @return {number}
 */
var firstMatchingIndex = function(s) {

    const arr = [...s];
    const n = arr.length;
    for (let i=0; i< Math.round(arr.length/2); i++)
    {
        if(arr[i] === arr[n-i-1]){
            return i;
        }
    }

    return -1;
    
};