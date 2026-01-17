// 13
console.log("13-topshiriq");
function mostFrequent(arr) {
    let counts = {};
    let max = 0, res;
    for (let x of arr) {
        counts[x] = (counts[x] || 0) + 1;
        if (counts[x] > max) {
            max = counts[x];
            res = x;
        }
    }
    return res;
}
console.log(mostFrequent([1, 3, 2, 3, 3, 1]));
console.log('')

