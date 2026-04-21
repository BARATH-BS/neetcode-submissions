class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let freq = {};
        let maxLength = 0
        let l = 0;
        let r = 0;

        while( r < s.length){
            if(freq[s[r]] >= 1){
                freq[s[l]]--;
                maxLength = Math.max(maxLength, r - l)
                l++;
                continue
            }
            freq[s[r]] = freq[s[r]]++ || 1;
            r++;
        }
        maxLength = Math.max(maxLength, r - l)
        return maxLength
    }
}
