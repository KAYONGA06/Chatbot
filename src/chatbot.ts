import readline from 'readline';
import { openai } from './client';

const separator = '\n\n+-+\n';


const model = 'gpt-3.5-turbo';



export async function startChat() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const promptUser = () => {
    rl.question('\nAsk me anything (type "/quit" to exit): ', async (input) => {
      if (input.trim().toLowerCase() === '/quit') {
        rl.close();
        return;
      }

      try {
        const stream = await openai.responses.create({
          model: 'gpt-4o-mini',
          input,
          stream: true,
        });

        process.stdout.write('\nAnswer:\n');

        for await (const chunk of stream) {
          // Safely handle only chunks with output_text
          if ('output_text' in chunk && typeof chunk.output_text === 'string') {
            process.stdout.write(chunk.output_text);
          }
        }

        console.log(separator);
      } catch (error) {
        console.error('\n❌ OpenAI error:', error);
      }

      promptUser();
    });
  };

  promptUser();
}
