// 16
function task16(s) {
    let isPalindrom = true;
    let cleanS = s.toLowerCase();
    for (let i = 0; i < Math.floor(cleanS.length / 2); i++) {
        if (cleanS[i] !== cleanS[cleanS.length - 1 - i]) {
            isPalindrom = false;
        }
    }
    console.log("16-topshiriq:", isPalindrom);
}
task16("Aziza");
console.log('')

