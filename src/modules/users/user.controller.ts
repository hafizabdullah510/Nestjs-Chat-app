import { Controller, UseFilters } from '@nestjs/common';
import { HttpExceptionFilter } from 'src/common/filters/http-exception.filter';

@Controller('api/user')
@UseFilters(HttpExceptionFilter)
export class UserController {}
