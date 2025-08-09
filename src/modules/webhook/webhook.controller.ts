import { Controller, Post, Request, UseFilters } from '@nestjs/common';
import { WebhookService } from './webhook.service';
import { verifyWebhook } from '@clerk/express/webhooks';
import { User } from '../users/entity/user.entity';
import { HttpExceptionFilter } from 'src/common/filters/http-exception.filter';
import { ResponseService } from 'src/common/services/response.service';

@Controller('api/webhook')
@UseFilters(HttpExceptionFilter)
export class WebhookController {
  constructor(
    private readonly webhookService: WebhookService,
    private readonly responseService: ResponseService,
  ) {}

  @Post('clerk')
  async handleClerkWebhook(@Request() req) {
    const evt = await verifyWebhook(req);
    let result: any;
    // Handle specific event types
    if (evt.type === 'user.created') {
      const user: User = {
        id: evt.data.id,
        first_name: evt.data.first_name || '',
        last_name: evt.data.last_name || '',
        phone_number: evt.data.phone_numbers[0]?.phone_number || '',
        email: evt.data.email_addresses[0]?.email_address || '',
        profile_image: evt.data.image_url || undefined,
        username: evt.data.username || undefined,
      };
      result = await this.webhookService.createUser(user);
    }
    return this.responseService.success(
      result,
      'Webhook processed successfully',
    );
  }
}
