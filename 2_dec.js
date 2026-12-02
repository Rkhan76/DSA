function subarrayproductlessthenk(arr,k){
    
    let product = 1
    let left = 0
    let count = 0


    for(let right=0;right<arr.length;right++){
        product *= arr[right]

        while(product >= k){
            product = product/arr[left]
            left++
        }

        count += right - left + 1
    }

    return count
}