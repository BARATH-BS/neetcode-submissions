class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const freq = nums.reduce((acc, val) => {
            acc[val] = acc[val] ? acc[val] + 1 : 1
            return acc 
        }, {})

        const freqCount = Object.keys(freq).reduce((acc, val) => {
            const count = freq[val];

            if(!acc[count]){
                acc[count] = []
            }

            acc[count].push(val)
            return acc
        }, {})

        // get the top k
        const sortOrder = Object.keys(freqCount).sort((a,b) => b - a);
        let res = []
        // console.log(freq, freqCount, sortOrder)
        for(let s of sortOrder){
            if(res.length < k){
                res=[...res, ...freqCount[s]]
            }
            else{
                break;
            }
        }
        // console.log(res)
        return res.slice(0,k)
    }
}
