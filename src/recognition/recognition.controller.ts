import { Controller, Post, Body, UseInterceptors, ClassSerializerInterceptor } from '@nestjs/common';
import { RecognitionService } from './recognition.service';
import { CompareDto, VerifyDto } from './dto/recognition.dto';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Auth } from 'src/common/decorators/auth.decorators';

@ApiTags('Recognition')
@ApiBearerAuth()
@Auth()
@UseInterceptors(ClassSerializerInterceptor)
@Controller('recognition')
export class RecognitionController {
  constructor(private readonly recognitionService: RecognitionService) {}

  @Post('identify')
  @ApiOperation({ summary: 'Identify an employee from a face descriptor (1:N)' })
  async identify(@Body() compareDto: CompareDto) {
    return await this.recognitionService.recognize(
      compareDto.descriptor,
      compareDto.threshold,
    );
  }

  @Post('compare')
  @ApiOperation({ summary: 'Compare two face descriptors (1:1)' })
  async compare(@Body() verifyDto: VerifyDto) {
    return await this.recognitionService.compare(
      verifyDto.descriptor1,
      verifyDto.descriptor2,
      verifyDto.threshold,
    );
  }
}