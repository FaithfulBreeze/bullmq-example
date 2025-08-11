import { Injectable } from '@nestjs/common';

export class Mail { // Nossa classe de email
    constructor(
        public readonly subject: string,
        public readonly content: string,
        public readonly address: string
    ) { }
}

@Injectable()
export class MailerService { // Nosso service que enviará emails

    async send(mail: Mail) {
        console.log('Aqui você pode processar o envio de emails com nodemailer')
    }
}
