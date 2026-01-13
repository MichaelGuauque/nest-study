import { Controller, Get } from '@nestjs/common';
import {EmpleadoService} from './empleado.service'

@Controller('empleado')
export class EmpleadoController {

    constructor(private empleadoService: EmpleadoService){}
    @Get()
    getEmpleado(){
        return this.empleadoService.getEmpleadoInfo();
    }
}
