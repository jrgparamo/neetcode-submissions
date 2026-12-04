class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): any {
        let store = {}; // key = sorted str, value array of indices

        for(let i = 0; i < strs.length; i++) {
            let str: string = strs[i].split('').sort().join();
            if (!store[str]) {
                store[str]=[];
            }
            store[str].push(strs[i])
        }
        return Object.values(store);
    }
}
