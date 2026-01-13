import { User } from "src/user/user";

export class Empleado {
    constructor(
        private id: number,
        private nombre: string,
        private phone: string,
        private dni: string,
        private user: User
    ){}
}
