import { ApiProperty } from '@nestjs/swagger';

export class UploadFileResponseDto {
  @ApiProperty({
    description: 'Public URL for the uploaded file.',
    example: 'http://localhost:3000/api/files/product/43c189ee-00cd-4dcb-abb5-b1d59017bcb9.png',
  })
  secureUrl: string;
}
