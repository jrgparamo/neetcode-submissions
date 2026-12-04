class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        let res = "";
        for (const s of strs) {
            res += s.length + "#" + s;
        }
        return res;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        const result: string[] = [];
        let i = 0;
        while (i < str.length) {
            const hashIdx = str.indexOf("#", i);
            const len = parseInt(str.substring(i, hashIdx), 10);
            result.push(str.substring(hashIdx + 1, hashIdx + 1 + len));
            i = hashIdx + 1 + len;
        }
        return result;
    }
}