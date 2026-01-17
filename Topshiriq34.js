// 34
const rateLimitMap = {};
function request(userId) {
    const now = Date.now();
    if (rateLimitMap[userId] && now - rateLimitMap[userId] < 1000) {
        console.log("34-topshiriq: Limitdan oshdi");
    } else {
        rateLimitMap[userId] = now;
        console.log("34-topshiriq: Muvaffaqiyatli");
    }
}
request("user1");

