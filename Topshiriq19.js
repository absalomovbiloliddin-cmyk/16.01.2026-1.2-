// 19
function task19(sentence) {
    let words = sentence.split(" ");
    let result = "";
    for (let word of words) {
        result += word[0].toUpperCase() + word.slice(1) + " ";
    }
    console.log("19-topshiriq:", result.trim());
}
task19("salom dunyo");
console.log('')

