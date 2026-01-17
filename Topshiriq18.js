// 18
function task18(sentence) {
    let words = sentence.split(" ");
    let longest = words[0];
    for (let i = 1; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i];
        }
    }
    console.log("18-topshiriq:", longest);
}
task18("Men dasturlashni o'rganyapman");
console.log('')

