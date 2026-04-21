class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const obj = {};
        for(let num of nums){
            if(obj[num]){
                return true
            }
            obj[num] = true;
        }
        return false
    }
}
