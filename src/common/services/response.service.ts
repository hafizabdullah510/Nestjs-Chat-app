import { Injectable, HttpStatus, HttpException } from '@nestjs/common';

@Injectable()
export class ResponseService {
  success<T>(data: T, message = 'Success') {
    return {
      success: true,
      message,
      data,
      statusCode: HttpStatus.OK,
    };
  }
  created<T>(data: T, message = 'Resource created successfully') {
    return {
      success: true,
      message,
      data,
      statusCode: HttpStatus.CREATED,
    };
  }

  error(message: string, statusCode = HttpStatus.BAD_REQUEST) {
    throw new HttpException(
      {
        success: false,
        message,
        data: null,
        statusCode,
      },
      statusCode,
    );
  }

  // Common error helpers
  notFound(message = 'Not found') {
    this.error(message, HttpStatus.NOT_FOUND);
  }

  badRequest(message = 'Bad request') {
    this.error(message, HttpStatus.BAD_REQUEST);
  }
}
