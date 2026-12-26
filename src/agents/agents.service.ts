import { Injectable } from '@nestjs/common';
import { LlmService } from '../llm/llm.service';
import { AGENT_INSTRUCTIONS } from './agents.instructions';

@Injectable()
export class AgentsService {
  constructor(private readonly llmService: LlmService) {}

  async chat(message: string) {
    return this.llmService.generateWithTools(message, AGENT_INSTRUCTIONS);
  }
}
