// 17
function task17(s) {
    let counts = {};
    for (let char of s) {
        counts[char] = (counts[char] || 0) + 1;
    }
    let result = null;
    for (let char of s) {
        if (counts[char] === 1) {
            result = char;
            break;
        }
    }
    console.log("17-topshiriq:", result);
}
task17("javascript");
console.log('')

