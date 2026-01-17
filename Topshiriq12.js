// 12
console.log("12-topshiriq");
function getUnique(arr) {
    let res = [];
    for (let i = 0; i < arr.length; i++) {
        if (!res.includes(arr[i])) res.push(arr[i]);
    }
    return res;
}
console.log(getUnique([1, 2, 2, 3, 1, 4]));
console.log('')

