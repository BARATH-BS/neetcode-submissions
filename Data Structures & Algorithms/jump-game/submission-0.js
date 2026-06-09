class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canJump(nums) {
        let goal = nums.length - 1;

        for (let i = nums.length - 1; i >= 0; i--) {
            let val = nums[i];
            if (val + i >= goal) {
                goal = i;
            }
        }
        return goal == 0;
    }
}
