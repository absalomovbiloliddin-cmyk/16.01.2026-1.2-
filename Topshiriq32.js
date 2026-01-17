// 32
function validateUser(username, age) {
    let isValid = true;
    if (username.length < 3) isValid = false;
    if (age < 18 || age > 100) isValid = false;
    console.log("32-topshiriq:", isValid);
}
validateUser("ali", 25);
