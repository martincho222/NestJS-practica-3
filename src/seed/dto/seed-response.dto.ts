import { ApiProperty } from '@nestjs/swagger';
import { AuthUserResponseDto } from '../../auth/dto/auth-response.dto';

export class SeedResponseDto {
  @ApiProperty({
    description: 'Seed execution message.',
    example: 'Seed executed successfully',
  })
  message: string;

  @ApiProperty({
    description: 'HTTP status code style value used by this endpoint.',
    example: 200,
  })
  code: number;

  @ApiProperty({
    description: 'Created admin user used for seeding products.',
    type: AuthUserResponseDto,
  })
  adminUser: AuthUserResponseDto;
}
