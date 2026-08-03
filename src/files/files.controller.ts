import {
  Controller,
  Get,
  Post,
  Param,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
  Res,
} from '@nestjs/common';
import { FilesService } from './files.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { fileFilter } from './helpers/fileFilter';
import { diskStorage } from 'multer';
import { generateFileName } from './helpers/fileNamer.helper';
import { Response } from 'express';
import { ConfigService } from '@nestjs/config';
import {
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiParam,
  ApiProduces,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UploadFileResponseDto } from './dto/upload-file-response.dto';



@ApiTags('Files')
@Controller('files')
export class FilesController {
  constructor(
    private readonly filesService: FilesService,
    private readonly configService: ConfigService,
  ) {}

  @Post('product')
  @ApiOperation({ summary: 'Upload a product image file' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
      required: ['file'],
    },
  })
  @ApiResponse({ status: 201, description: 'File uploaded successfully.', type: UploadFileResponseDto })
  @ApiResponse({ status: 400, description: 'Invalid file or missing file.' })
  @UseInterceptors(
    FileInterceptor('file', {
      fileFilter: fileFilter,
      storage: diskStorage({
        destination: './static/uploads',
        filename: generateFileName,
      }),
    })
  )
  uploadProductImage(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('make sure that the file is an image with a valid extension (jpg, jpeg, png, gif)');
    }

    // const secureUrl = `${ file.filename}`;
    //http://localhost:3000/api/files/product/43c189ee-00cd-4dcb-abb5-b1d59017bcb9.png
    const secureUrl = `${this.configService.get('HOST_API')}/files/product/${file.filename}`;
    return {
      secureUrl,
    };
  }

  @Get('product/:imageName')
  @ApiOperation({ summary: 'Get a product image by file name' })
  @ApiParam({ name: 'imageName', description: 'Product image file name' })
  @ApiProduces('image/png', 'image/jpeg', 'image/gif')
  @ApiResponse({ status: 200, description: 'Image file returned.' })
  @ApiResponse({ status: 400, description: 'Image not found.' })
  findProductImage(
    @Res() res: Response,
    @Param('imageName') imageName: string,
  ) {

    const path = this.filesService.getStaticProductImage(imageName);


    res.sendFile(path);
  }

}
