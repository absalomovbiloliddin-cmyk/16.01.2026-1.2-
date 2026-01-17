// 30
function task30() {
    setTimeout(() => {
        console.log("30-topshiriq; 2 soniyadan keyin bir marta chiqdi");
    }, 2000);

    let count = 0;
    let interval = setInterval(() => {
        count++;
        console.log("30-topshiriq; Har 1 soniyada chiqmoqda...");
        if (count === 3) clearInterval(interval);
    }, 1000);
}
task30();
console.log('')
