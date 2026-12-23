import { Injectable } from '@nestjs/common';
import { LlmService } from '../llm/llm.service';

@Injectable()
export class AgentsService {
  constructor(private readonly llmService: LlmService) {}

  async chat(message: string) {
    return this.llmService.generate(message);
  }
}
