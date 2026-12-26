import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OpenAI } from 'openai';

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
    const response = this.client.responses.create({
      model: this.model,
      instructions: instructions,
      input: [
        {
          role: 'user',
          content: message,
        },
      ],
    });

    return (await response).output_text;
  }
}
