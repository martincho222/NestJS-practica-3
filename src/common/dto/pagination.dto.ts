import { ApiPropertyOptional } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsOptional, IsPositive, Min } from "class-validator";





export class PaginationDto {

  @ApiPropertyOptional({
    description: 'Número máximo de resultados a devolver.',
    default: 10,
    minimum: 1,
  })
    @IsOptional()
    @IsPositive()
    @Type(() => Number)
  limit?: number;

  @ApiPropertyOptional({
    description: 'Número de resultados a omitir (para paginación).',
    default: 0,
    minimum: 0,
  })
    @IsOptional()
    @Min(0)
    @Type(() => Number)
  offset?: number;
}