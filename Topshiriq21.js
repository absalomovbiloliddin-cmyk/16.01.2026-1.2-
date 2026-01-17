// 21
function task21() {
    function sayHello() { return "Salom!"; }
    function wrapper(fn) {
        console.log("21-topshiriq:", fn());
    }
    wrapper(sayHello);
}
task21();
console.log('')

