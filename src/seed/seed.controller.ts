import { Controller, Get } from '@nestjs/common';
import { SeedService } from './seed.service';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { SeedResponseDto } from './dto/seed-response.dto';
import { Auth } from '../auth/decorators';
import { ValidRoles } from '../auth/interfaces';


@ApiTags('Seed')
@Controller('seed')
export class SeedController {
  constructor(private readonly seedService: SeedService) {}

  @Get()
  @ApiOperation({ summary: 'Execute database seed process' })
  @ApiResponse({ status: 200, description: 'Seed executed successfully.', type: SeedResponseDto })
  @ApiResponse({ status: 500, description: 'Internal Server Error.' })
  @Auth(ValidRoles.admin)
  executeSeed() {
    return this.seedService.runSeed();
  }

}
