import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { EmpleadoModule } from './empleado/empleado.module';

@Module({
  imports: [UserModule, EmpleadoModule],
})
export class AppModule {}
