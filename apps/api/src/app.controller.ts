import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { HELLO_SHARED } from '@acme/shared';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return HELLO_SHARED;
  }
}
