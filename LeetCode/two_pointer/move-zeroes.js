// 283. Move Zeroes

/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var moveZeroes = function (nums) {
    let l = 0;
    for (let i = 0; i < nums.length; i++) {
        if (nums[l] == 0) {
            let temp = nums[l];
            nums.splice(l, 1);
            nums.push(temp);
        } else {
            l++;
        }
    }
    return nums;
};

// console.log(moveZeroes([0, 1, 0, 3, 12])); // [1,3,12,0,0]


// second approach
/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var _moveZeroes = function (nums) {

    let left = 0;
    let right = 0;

    for (let i = 0; i < nums.length; i++) {
        if (nums[left] === 0 && nums[right] === 0) {
            right++;
        } else {
            let temp = nums[left];
            nums[left] = nums[right];
            nums[right] = temp;
            left++;
            right++;
        }
    }
    return nums;
};

console.log(_moveZeroes([0, 1, 1, 0, 0, 5, 7, 9, 7]))