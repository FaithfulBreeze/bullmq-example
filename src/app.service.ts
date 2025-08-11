import { InjectQueue } from '@nestjs/bullmq';
import { Injectable } from '@nestjs/common';
import { Queue } from 'bullmq';
import { Mail } from './mailer/mailer.service';

@Injectable()
export class AppService {

  emails = [ // Nosso Mock de emails de exemplo
    'fulano@gmail.com',
    'ciclano@gmail.com',
    'beltrano@gmail.com',
    'tiao@gmail.com',
    'betin@gmail.com',
    'seuchico@gmail.com'
  ]

  constructor(
    @InjectQueue('send-email') private readonly sendEmailQueue: Queue // Injetando fila
  ) { }

  sendEmails() {

    this.emails.forEach(email => { // Adicionando um novo email na fila para cada endereço
      this.sendEmailQueue.add(
        'send-email',
        new Mail(
          'Novo post no Linkedin',
          'Lorem ipsum dolor sit amet',
          email
        )
      )
    })

    return { message: 'Emails adicionados a fila!' } // Retornar 202 Accepted e avisar que o processamento começou
  }
}
