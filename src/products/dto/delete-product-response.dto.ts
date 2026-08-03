import { ApiProperty } from '@nestjs/swagger';

export class DeleteProductResponseDto {
  @ApiProperty({
    description: 'Deletion confirmation message.',
    example: 'Product with id 0b6169e1-1c8e-4482-85c9-f8cd8c9602a3 has been removed',
  })
  message: string;
}
