import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
} from '@nestjs/common';
import { Response } from 'express';
import { ApiResponseDto } from '../dto/api-response.dto';

interface HttpExceptionResponse {
  message: string | string[];
  error?: string;
  statusCode?: number;
}

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse();

    // If the exception is already in API response format, use it directly
    if (exceptionResponse instanceof ApiResponseDto) {
      return response.status(status).json(exceptionResponse);
    }

    // Otherwise, format it into standard response
    const message =
      typeof exceptionResponse === 'string'
        ? exceptionResponse
        : (exceptionResponse as HttpExceptionResponse)?.message ||
          'An error occurred';

    const formattedMessage = Array.isArray(message) ? message[0] : message;

    const apiResponse = new ApiResponseDto(
      false,
      formattedMessage,
      null,
      status,
    );

    response.status(status).json(apiResponse);
  }
}
