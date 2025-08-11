import { Controller, Post, HttpCode } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post()
  @HttpCode(202) // Codigo 202 Accepted
  sendEmails() {
    return this.appService.sendEmails();
  }
}
