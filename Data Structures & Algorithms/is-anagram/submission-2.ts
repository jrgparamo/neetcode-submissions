class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        let sStore = new Map();
        let tStore = new Map();
        let result: boolean = true;

        if (s.length !== t.length){
            return false;
        }

        let sSorted: string = s.split('').sort().join();
        let tSorted: string = t.split('').sort().join();
        return sSorted == tSorted;

        // 1 loop as this assumes each string is of equal length
        for(let i = 0; i < s.length; i++) {
            if(sStore.has(s[i])) {
                sStore.set(s[i], sStore.get(s[i]) + 1)
            } else {
                sStore.set(s[i], 1);
            }
            if (tStore.has(t[i])) {
                tStore.set(t[i], tStore.get(t[i]) + 1);
            } else {
                tStore.set(t[i], 1);
            }
        }

        for(const [key, value] of sStore) {
            if(!tStore.has(key) || tStore.get(key) !== value) {
                return false;
            }
        }

        return result;
    }
}
