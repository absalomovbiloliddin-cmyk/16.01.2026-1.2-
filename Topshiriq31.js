// 31

console.log("Start");
setTimeout(() => {
    console.log("Async task (macrotask) bajarildi");
}, 0);
Promise.resolve().then(() => console.log("Promise (microtask) bajarildi"));
console.log("End");
