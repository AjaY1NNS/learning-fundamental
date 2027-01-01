// 283. Move Zeroes

/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var moveZeroes = function(nums) {
    let l=0;
    for(let i =0;i<nums.length;i++){
        if(nums[l]==0){
            let temp = nums[l];
            nums.splice(l,1);
            nums.push(temp);
        }else{
            l++;
        }
    }
    
};