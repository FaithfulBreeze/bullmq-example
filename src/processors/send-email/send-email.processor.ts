import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Job } from "bullmq";
import { Mail, MailerService } from "../../mailer/mailer.service";

@Processor('send-email') // Decora nossa classe como processor
export class SendEmailProcessor extends WorkerHost { // Entendendo WorkerHost para implementarmos o metodo process
    constructor(private readonly mailerService: MailerService) {
        super()
    }
    
    async process(job: Job<Mail>): Promise<void> {
        await this.mailerService.send(job.data)
    }
}