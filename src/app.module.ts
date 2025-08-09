import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChatModule } from './modules/chat/chat.module';
import AppDataSource from './database/datasource';
import { WebhookModule } from './modules/webhook/webhook.module';
import { UserModule } from './modules/users/user.module';
import { CommonModule } from './common/common.module';

@Module({
  imports: [
    TypeOrmModule.forRoot(AppDataSource.options),
    ChatModule,
    CommonModule,
    WebhookModule,
    UserModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
