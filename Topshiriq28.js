// 28
async function task28() {
    try {
        let result = await new Promise((res) => res("Async natija"));
        console.log("28-topshiriq:", result);
    } catch (err) {
        console.log(err);
    }
}
task28();
console.log('')
