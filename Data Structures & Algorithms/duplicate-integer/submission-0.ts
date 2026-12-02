class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {

const s = new Set(nums)


if(s.size !== nums.length){
    return true
}
else return false
}
}