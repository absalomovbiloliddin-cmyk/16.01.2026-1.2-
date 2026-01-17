// 7
console.log("7-topshiriq");
function isPrime(n) {
    let flag = n > 1;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) flag = false;
    }
    return flag;
}
console.log(isPrime(7));
console.log('')

