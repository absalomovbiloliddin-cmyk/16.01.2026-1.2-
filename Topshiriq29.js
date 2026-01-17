// 29
function task29() {
    let p1 = new Promise(res => res(1));
    let p2 = new Promise(res => res(2));
    let results = [];
    let count = 0;
    [p1, p2].forEach((p, i) => {
        p.then(val => {
            results[i] = val;
            count++;
            if (count === 2) console.log("29-topshiriq;", results);
        });
    });
}
task29();
console.log('')
