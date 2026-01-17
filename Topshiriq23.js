// 23
const task23 = {
    name: "NodeJS",
    regularFn: function() {
        console.log("23-topshiriq:", this.name);
    },
    arrowFn: () => {
        console.log("23-topshiriq:", this ? this.name : "undefined");
    }
};
task23.regularFn();
task23.arrowFn();
console.log('')

