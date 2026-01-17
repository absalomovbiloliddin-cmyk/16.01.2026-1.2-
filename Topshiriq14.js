// 14
console.log("14-topshiriq");
function getCommon(arr1, arr2) {
    let common = [];
    for (let i = 0; i < arr1.length; i++) {
        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                common.push(arr1[i]);
                break;
            }
        }
    }
    return common;
}
console.log(getCommon([1, 2, 3], [2, 3, 4]));
console.log('')

