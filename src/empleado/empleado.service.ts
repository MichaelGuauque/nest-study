import { Injectable, NotFoundException } from '@nestjs/common';
import { Empleado } from './empleado';
import { User } from 'src/user/user';

@Injectable()
export class EmpleadoService {

    getEmpleadoInfo(){
        const empleado = new Empleado(1, 'Michael Guauque', '3013484093', '1234556779', new User(1, 'michael@gmail.com', '123'));
        return empleado;
        // return new NotFoundException('Empleado no encontrado');
    }
}
