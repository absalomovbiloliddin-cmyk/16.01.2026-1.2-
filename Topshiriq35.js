// 35
class CustomError extends Error {
    constructor(message) {
        super(message);
        this.name = "CustomError";
    }
}
try {
    throw new CustomError("Maxsus xatolik yuz berdi");
} catch (err) {
    console.log("35-topshiriq:", err.name, "-", err.message);
}