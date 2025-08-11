import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BullModule } from '@nestjs/bullmq';

@Module({
  imports: [BullModule.forRoot({
    connection: {
      url: 'redis://default:redispw@localhost:6379', // Conexão com  o redis
    }, 
    defaultJobOptions: {
      attempts: 3, // Quantas tentativas até que o job conclua
      backoff: {
        type: 'fixed', // Estratégia de backoff, fixed para delay fixo e exponential para delay exponencial
        delay: 3000 // Delay em ms entre cada tentatia
      },
      keepLogs: 1, // Quantidade de logs das tentativas devem ser armazenadas, aqui nesse caso, só a ultima
      lifo: false, // Inverte a ordem de processamento para LIFO (Last in, first out), o default é false
    }
  })],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
