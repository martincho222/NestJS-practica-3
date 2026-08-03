import { ApiProperty } from '@nestjs/swagger';
import { AuthenticatedUserResponseDto } from './auth-response.dto';

export class PrivateRouteResponseDto {
  @ApiProperty({
    description: 'Operation status.',
    example: true,
  })
  ok: boolean;

  @ApiProperty({
    description: 'Route message.',
    example: 'This is a private route, you should be authenticated to see this',
  })
  message: string;

  @ApiProperty({
    description: 'Authenticated user from JWT.',
    type: AuthenticatedUserResponseDto,
  })
  user: AuthenticatedUserResponseDto;

  @ApiProperty({
    description: 'Authenticated user email.',
    example: 'user@example.com',
  })
  userEmail: string;

  @ApiProperty({
    description: 'Raw HTTP headers list.',
    type: [String],
    example: ['Host', 'localhost:3000', 'Authorization', 'Bearer token'],
  })
  rawHeaders: string[];
}

export class RoleProtectedRouteResponseDto {
  @ApiProperty({
    description: 'Operation status.',
    example: true,
  })
  ok: boolean;

  @ApiProperty({
    description: 'Authenticated user from JWT.',
    type: AuthenticatedUserResponseDto,
  })
  user: AuthenticatedUserResponseDto;
}
