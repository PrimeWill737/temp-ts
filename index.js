"use strict";
class Admin {
    name;
    email;
    adminLevel;
    constructor(name, email, adminLevel) {
        this.name = name;
        this.email = email;
        this.adminLevel = adminLevel;
    }
    login() {
        console.log("Admin logged in successfully");
    }
}
class Customer {
    name;
    email;
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }
    login() {
        console.log("Customer logged in successfully");
    }
}
class Authenticate {
    static login(user) {
        user.login();
    }
}
const admin = new Admin("William", "williambosworth420@gmail.com", 1);
const customer = new Customer("Zoe", "bosworth420@gmail.com");
Authenticate.login(admin);
Authenticate.login(customer);
module.exports = console;
//# sourceMappingURL=index.js.map