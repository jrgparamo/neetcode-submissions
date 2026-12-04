class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        let store = new Map();
        let currentNum: number;
        for(let i = 0; i < nums.length; i++) {
            currentNum = nums[i];
            if (store.has(String(currentNum))) {
                return true;
            } else {
                store.set(String(currentNum), i);
            }
        }
        return false;
    }
}
