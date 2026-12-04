class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals) {
        // Meet base codition
        if(intervals.length < 1) { return [] }

        // Now sort the interval array
        let sorted = intervals.sort((a, b) => {
            if(a[0] < b[0]) {
                return -1
            } else if (a[0] > b[0]){
                return 1
            }
            return 0
        })

        // Now build the merged array
        // Since it is sorted sequentially the first item is always in first
        let merged = [sorted[0]];

        for (let i = 1; i < sorted.length; i++ ) {
            // we pop the last element in the to compare individual start, end digits
            let lastElem = merged.pop();
            const [start, end] = lastElem;
            const nextStart = sorted[i][0];
            const nextEnd = sorted[i][1];
            if (end >= nextStart) {
                // Take the largest of the ends
                let mergedItem = [start, Math.max(end, nextEnd)]
                merged.push(mergedItem)
            } else {
                // Otherwise the elems dont overlap
                merged.push(lastElem, sorted[i])
            }
        }

        return merged;        
    }
}
