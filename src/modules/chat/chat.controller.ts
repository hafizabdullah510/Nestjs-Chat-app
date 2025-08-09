import {
  Controller,
  UseFilters,
  Get,
  UseGuards,
  Req,
  BadRequestException,
} from '@nestjs/common';
import { ChatService } from './chat.service';
import { HttpExceptionFilter } from 'src/common/filters/http-exception.filter';
import { ResponseService } from 'src/common/services/response.service';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { Request } from 'express';

@Controller('api/chat')
@UseFilters(HttpExceptionFilter)
export class ChatController {
  constructor(
    private readonly chatService: ChatService,
    private readonly responseService: ResponseService,
  ) {}

  @Get('messages')
  @UseGuards(AuthGuard)
  async getMessages(@Req() req) {
    console.log(req.auth.userId);
    return this.responseService.success(
      req.auth.userId,
      'Messages retrieved successfully',
    );
  }
}
