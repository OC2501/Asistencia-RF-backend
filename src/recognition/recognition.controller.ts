import { Controller, Post, Body } from '@nestjs/common';
import { RecognitionService } from './recognition.service';

@Controller('recognition')
export class RecognitionController {
  constructor(private readonly recognitionService: RecognitionService) {}

  @Post('compare')
  async recognize(
    @Body() body: { faceDescriptor: number[]; threshold?: number },
  ) {
    return await this.recognitionService.recognize(
      body.faceDescriptor,
      body.threshold,
    );
  }

  @Post('verify')
  async compare(
    @Body()
    body: { descriptor1: number[]; descriptor2: number[]; threshold?: number },
  ) {
    return await this.recognitionService.compare(
      body.descriptor1,
      body.descriptor2,
      body.threshold,
    );
  }
}

