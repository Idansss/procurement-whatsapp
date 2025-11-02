import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Query,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  HttpCode,
  HttpStatus,
  Body,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { FilesService } from './files.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Files')
@Controller('files')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class FilesController {
  constructor(private readonly filesService: FilesService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Upload file' })
  async upload(
    @UploadedFile() file: Express.Multer.File,
    @CurrentUser('id') userId: string,
    @Body() body: { relatedEntity?: string; relatedEntityId?: string; tags?: string },
  ) {
    return this.filesService.upload(file, userId, {
      relatedEntity: body.relatedEntity,
      relatedEntityId: body.relatedEntityId,
      tags: body.tags?.split(','),
    });
  }

  @Get()
  @ApiOperation({ summary: 'Get user files' })
  async findAll(
    @CurrentUser('id') userId: string,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 20,
  ) {
    return this.filesService.findAll(userId, page, limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get file by ID' })
  async findOne(@Param('id') id: string) {
    return this.filesService.findById(id);
  }

  @Get(':id/download')
  @ApiOperation({ summary: 'Get file download URL' })
  async getDownloadUrl(@Param('id') id: string) {
    const url = await this.filesService.getDownloadUrl(id);
    return { url };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete file' })
  async remove(@Param('id') id: string, @CurrentUser('id') userId: string) {
    await this.filesService.delete(id, userId);
  }
}

