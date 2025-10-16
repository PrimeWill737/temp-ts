export = console;
// class User {
//     constructor(
//         public FirstName: string,
//         private LastName: string,
//         protected age: number,
//     ) {
//         if(age>100 || age<0){
//             throw new Error("Age must be between 0 and 100");
//         }
//     }

//     public fullname(): string {
//         return `${this.FirstName} ${this.LastName}`;
//     }
// }

// const william: User = new User ("William", "Bosworth", 22);
// const Zoe: User = new User ("Zoe", "William", 19);

// console.log(william.fullname());
// console.log(Zoe.fullname());

interface User {
    name: string;
    email: string;
    login(): void;
}

class Admin implements User {
    constructor(public name: string,
        public email: string, public adminLevel: number){}
        login(): void {
            console.log("Admin logged in successfully")
        }
}

class Customer implements User {
    constructor(public name: string,
        public email: string,){}
        login(): void {
            console.log("Customer logged in successfully")
        }
}

class Authenticate {
    public static login(user: User) {
        user.login();
    }
}

const admin: Admin = new Admin("William", "williambosworth420@gmail.com", 1);
const customer: Customer = new Customer("Zoe", "bosworth420@gmail.com");

Authenticate.login(admin);
Authenticate.login(customer);