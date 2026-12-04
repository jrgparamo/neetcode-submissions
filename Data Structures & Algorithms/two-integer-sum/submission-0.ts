class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        let store = new Map();

        for (let i = 0; i < nums.length; i++) {
            let difference = target - nums[i];
            if(store.has(difference)){
                return [store.get(difference), i]
            } else {
                store.set(nums[i], i)
            }
        }
    }
}
