//26. Remove Duplicates from Sorted Array

/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function(nums) {

    let m=0,n=1;
    for(let i=0;i<nums.length;i++){
        if(nums[m] == nums[n]){
        nums.splice(n,1);
           i--;
        }else{
            m++;
            n++;
        }
    }
};