export class ApiResponseDto<T> {
  success: boolean;
  message: string;
  data: T | null;
  statusCode: number;

  constructor(
    success: boolean,
    message: string,
    data: T | null,
    statusCode: number,
  ) {
    this.success = success;
    this.message = message;
    this.data = data;
    this.statusCode = statusCode;
  }
}
