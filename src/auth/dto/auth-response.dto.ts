import { ApiProperty, ApiPropertyOptional, OmitType } from '@nestjs/swagger';

export class AuthUserResponseDto {
  @ApiProperty({
    description: 'Unique user identifier.',
    example: '0b6169e1-1c8e-4482-85c9-f8cd8c9602a3',
  })
  id: string;

  @ApiProperty({
    description: 'User email.',
    example: 'user@example.com',
  })
  email: string;

  @ApiPropertyOptional({
    description: 'Hashed password. Present in current register/login implementation.',
    example: '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
  })
  password?: string;

  @ApiProperty({
    description: 'User full name.',
    example: 'Jane Doe',
  })
  fullName: string;

  @ApiProperty({
    description: 'Indicates if the user is active.',
    example: true,
  })
  isActive: boolean;

  @ApiProperty({
    description: 'Assigned roles.',
    type: [String],
    example: ['user'],
  })
  roles: string[];

  @ApiPropertyOptional({
    description: 'Creation timestamp when included by the query.',
    example: '2026-08-03T19:14:30.567Z',
  })
  createdAt?: Date;

  @ApiPropertyOptional({
    description: 'Last update timestamp when included by the query.',
    example: '2026-08-03T19:14:30.567Z',
  })
  updatedAt?: Date;
}

export class AuthResponseDto extends AuthUserResponseDto {
  @ApiProperty({
    description: 'JWT access token.',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  })
  token: string;
}

export class AuthStatusResponseDto extends OmitType(AuthResponseDto, [
  'password',
] as const) {}

export class AuthenticatedUserResponseDto extends OmitType(AuthUserResponseDto, [
  'password',
] as const) {}
