// 25
function task25() {
    let salaries = { a: 100, b: 200, c: 300 };
    let sum = 0;
    for (let key in salaries) {
        sum += salaries[key];
    }
    console.log("25-topshiriq:", sum);
}
task25();
console.log('')
