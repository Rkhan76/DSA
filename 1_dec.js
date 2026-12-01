
function maxSumSubarray(arr){
    let best = arr[0]
    let ans = arr[0]

    for(let i=1;i<arr.length;i++){
        best = Math.max(arr[i]+best, arr[i])
        ans = Math.max(ans, best)
    }

    return ans
}

function maxAbsSumSub(arr){
    let minEnd = arr[0]
    let maxEnd = arr[0]
    let minSum = arr[0]
    let maxSum = arr[0]
    

    for(let i=1;i<arr.length;i++){
        let v1 = arr[i]
        let v2 = minEnd + arr[i]
        let v3 = maxEnd + arr[i]

        minEnd = Math.min(v1, Math.min(v2,v3))
        maxEnd = Math.max(v1, Math.max(v2,v3))
        minSum = Math.min(minSum, minEnd)
        maxSum = Math.max(maxSum, maxEnd)
    }

    return Math.max(Math.abs(minSum), Math.abs(maxSum))
}

console.log(maxAbsSumSub([1,-3,2,3,-4]))