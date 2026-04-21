class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let maxProfit = 0;
        let l = 0;
        let r = 1;
        while(r<prices.length){
            let profit = prices[r] - prices[l];

            if(profit < 0){
                l = r;
            }
            r++
            if(profit > maxProfit){
                maxProfit = profit
            }
        }
        return maxProfit
    }
}
