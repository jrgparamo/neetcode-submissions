class Solution {
    private glue: string = "#";

    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        let fullString = "";
        for (const s of strs) {
            fullString += s.length + this.glue + s;
        }
        return fullString;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        let i = 0;
        const res: string[] = [];
        while(i < str.length) {
            const indx = str.indexOf(this.glue, i);
            const sub = parseInt(str.substring(i, indx), 10);
            res.push(str.substring(indx + 1, indx + 1 + sub));
            i = indx + 1 + sub;
        }
        return res;
    }

}