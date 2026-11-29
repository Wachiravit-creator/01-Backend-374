
import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class FineService {
  calculate(days: number, type: string) {
    //ตรวจสอบวัน
    if (!Number.isInteger(days) || days < 0) {
      throw new BadRequestException('Invalid days');
    }
    //กำหนดค่าปรับ
    const rates = {
      general: 5,
      reserve: 20,
      reference: 50,
    };

    if (!(type in rates)) {
      throw new BadRequestException('Invalid type');
    }

    const rate = rates[type as keyof typeof rates];
    //คำนวณวันที่ต้องเสียค่าปรับ
    const chargeableDays = Math.max(0, days - 3);
    //จำกัดค่าปรับสูงสุด 500 บาท
    const total = Math.min(chargeableDays * rate, 500);

    return {
      days,
      type,
      chargeableDays,
      rate,
      total,
    };
  }
}
