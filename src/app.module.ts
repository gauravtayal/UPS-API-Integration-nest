import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { CarrierModule } from './carrier/carrier.module';

@Module({
  imports: [ConfigModule.forRoot(), CarrierModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
