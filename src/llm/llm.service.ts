import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OpenAI } from 'openai';
import { getTicketsDetails } from '../tools/get-tickets.tool';

@Injectable()
export class LlmService {
  private client: OpenAI;
  private model: string;

  constructor(private readonly config: ConfigService) {
    this.client = new OpenAI({
      apiKey: this.config.getOrThrow<string>('GROQ_API_KEY'),
      baseURL: this.config.get<string>('GROQ_BASE_URL'),
    });

    this.model = this.config.get<string>('GROQ_MODEL') ?? 'openai/gpt-oss-120b';
  }

  async generate(message: string, instructions: string): Promise<string> {
    const response = await this.client.responses.create({
      model: this.model,
      instructions: instructions,
      input: [
        {
          role: 'user',
          content: message,
        },
      ],
    });

    return response.output_text;
  }

  async generateWithTools(
    message: string,
    instructions: string,
  ): Promise<{
    reply: string;
    toolCalls: { name: string; arguments: any; callId: string }[];
  }> {
    const response = await this.client.responses.create({
      model: this.model,
      instructions: instructions,
      input: [
        {
          role: 'user',
          content: message,
        },
      ],
      tools: [getTicketsDetails],
      tool_choice: 'auto',
      store: false,
    });

    if (response.status !== 'completed') {
      throw new Error(`LLM response not completed: ${response.status}`);
    }

    const toolCalls = response.output
      .filter((item) => item.type === 'function_call')
      .map((item) => ({
        name: item.name,
        arguments: JSON.parse(item.arguments),
        callId: item.call_id,
      }));

    return {
      reply: response.output_text,
      toolCalls,
    };
  }
}
