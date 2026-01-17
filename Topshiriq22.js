// 22
function task22() {
    function createCounter() {
        let count = 0;
        return function() {
            count++;
            return count;
        };
    }
    const counter = createCounter();
    console.log("22-topshiriq:", counter(), counter());
}
task22();
console.log('')
