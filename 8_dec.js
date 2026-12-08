function mergeOverlappingIntervals(intervals) {
    intervals = intervals.sort((a,b)=> a[0]-b[0])

    let res = []
    let start1 = intervals[0][0]
    let end1 = intervals[0][1]

    for(let i=1;i<intervals.length;i++){
        let start2 = intervals[i][0]
        let end2 = intervals[i][1]

        if(end1 >= start2){
            end1 = Math.max(end1,end2)
            continue
        }

        res.push([start1,end1])
        start1 = intervals[i][0]
        end1 = intervals[i][1]
    }

    res.push([start1,end1])

    return res
}

// console.log(mergeOverlappingIntervals([[1,3],[2,6],[8,10],[15,18]]))

// Input: intervals = [[1,3],[2,6],[8,10],[15,18]]
// Output: [[1,6],[8,10],[15,18]]

function insertInterval(intervals, newInterval){
    let res = []
    let insert = false

    for(let i = 0;i<intervals.length;i++){
        if(insert === false && intervals[i][0] > newInterval[0]){
            res.push(newInterval)
            insert = true
        }
        res.push(intervals[i])
    }

    if(insert == false){
        res.push(newInterval)
    }

    let merged = []
    let start1 = res[0][0]
    let end1 = res[0][1]

    for(let i=1;i<res.length;i++){
        let start2 = res[i][0]
        let end2 = res[i][1]

        if(end1 >= start2){
            end1 = Math.max(end1, end2)
            continue
        }

        merged.push([start1,end1])
        start1 = start2
        end1 = end2
    }

    merged.push([start1,end1])
    return merged
}

console.log(insertInterval([[1,2],[3,5],[6,7],[8,10],[12,16]],[4,8]))

// Input: intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]], newInterval = [4,8]
// Output: [[1,2],[3,10],[12,16]]
// Explanation: Because the new interval [4,8] overlaps with [3,5],[6,7],[8,10].