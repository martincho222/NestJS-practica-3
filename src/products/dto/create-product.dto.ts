import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsIn, IsInt, IsNumber, IsOptional, IsPositive, IsString, MinLength } from 'class-validator';

export class CreateProductDto {
  @ApiProperty({
    description: 'Nombre visible del producto para los clientes.',
    example: 'Camiseta Teslo Classic',
    minLength: 1,
  })
  @IsString()
  @MinLength(1)
  title: string;

  @ApiPropertyOptional({
    description: 'Precio del producto en la moneda del negocio.',
    example: 29.99,
    minimum: 1,
  })
  @IsNumber()
  @IsPositive()
  @IsOptional()
  price?: number;

  @ApiPropertyOptional({
    description: 'Descripción detallada del producto.',
    example: 'Camiseta de algodón con diseño moderno y cómodo.',
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({
    description: 'Slug único para URLs amigables.',
    example: 'camiseta-teslo-classic',
  })
  @IsString()
  @IsOptional()
  slug?: string;

  @ApiPropertyOptional({
    description: 'Cantidad disponible del producto en inventario.',
    example: 25,
    minimum: 0,
  })
  @IsInt()
  @IsOptional()
  @IsPositive()
  stock?: number;

  @ApiProperty({
    description: 'Tallas disponibles para el producto.',
    example: ['S', 'M', 'L', 'XL'],
    type: [String],
  })
  @IsString({ each: true })
  @IsArray()
  sizes: string[];

  @ApiProperty({
    description: 'Género o segmento de público al que va dirigido el producto.',
    example: 'men',
    enum: ['men', 'women', 'unisex', 'kid'],
  })
  @IsIn(['men', 'women', 'unisex', 'kid'])
  gender: string;

  @ApiPropertyOptional({
    description: 'Etiquetas para categorizar o filtrar el producto.',
    example: ['casual', 'verano', 'nuevo'],
    type: [String],
  })
  @IsString({ each: true })
  @IsArray()
  @IsOptional()
  tags: string[];

  @ApiPropertyOptional({
    description: 'URLs de imágenes asociadas al producto.',
    example: ['https://example.com/images/product-1.jpg'],
    type: [String],
  })
  @IsString({ each: true })
  @IsArray()
  @IsOptional()
  images?: string[];
}
