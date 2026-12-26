import { BadRequestException, Body, Controller, Post } from '@nestjs/common';
import { AgentsService } from './agents.service';

@Controller('agents')
export class AgentsController {
  constructor(private readonly agentsService: AgentsService) {}

  @Post('chat')
  async chat(@Body() body: { message: string }) {
    if (!body || !body.message) {
      throw new BadRequestException('Message is required');
    }
    const reply = await this.agentsService.chat(body.message);
    return { reply, message: body.message };
  }
}
