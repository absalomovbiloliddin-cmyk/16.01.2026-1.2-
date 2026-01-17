// 26
function task26() {
    function deepClone(obj) {
        if (obj === null || typeof obj !== "object") return obj;
        let clone = Array.isArray(obj) ? [] : {};
        for (let key in obj) {
            clone[key] = deepClone(obj[key]);
        }
        return clone;
    }
    let original = { a: 1, b: { c: 2 } };
    let copy = deepClone(original);
    console.log("26-topshiriq:", copy.b.c === original.b.c);
}
task26();
console.log('')

