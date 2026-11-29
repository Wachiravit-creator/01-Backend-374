
import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { FineService } from './fine.service.js';

@Controller('fine')
export class FineController {
  constructor(private readonly fineService: FineService) {}

  @Get()
  calculate(
    @Query('days') days: string,
    @Query('type') type: string,
  ) {
    const num = Number(days);

    if (days === undefined || days === '' || !Number.isInteger(num) || num < 0) {
      throw new BadRequestException('Invalid days');
    }

    return this.fineService.calculate(num, type);
  }
}
