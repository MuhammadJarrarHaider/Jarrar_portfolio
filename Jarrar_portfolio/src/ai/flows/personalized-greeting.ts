// src/ai/flows/personalized-greeting.ts
'use server';
/**
 * @fileOverview A flow that generates a personalized greeting message based on visitor information.
 *
 * - personalizedGreeting - A function that generates a personalized greeting message.
 * - PersonalizedGreetingInput - The input type for the personalizedGreeting function.
 * - PersonalizedGreetingOutput - The return type for the personalizedGreeting function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedGreetingInputSchema = z.object({
  visitorProfile: z
    .string()
    .describe('A description of the visitor profile, including their interests, skills, and background.'),
});
export type PersonalizedGreetingInput = z.infer<typeof PersonalizedGreetingInputSchema>;

const PersonalizedGreetingOutputSchema = z.object({
  greeting: z.string().describe('A personalized greeting message for the visitor.'),
});
export type PersonalizedGreetingOutput = z.infer<typeof PersonalizedGreetingOutputSchema>;

export async function personalizedGreeting(input: PersonalizedGreetingInput): Promise<PersonalizedGreetingOutput> {
  return personalizedGreetingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedGreetingPrompt',
  input: {schema: PersonalizedGreetingInputSchema},
  output: {schema: PersonalizedGreetingOutputSchema},
  prompt: `You are a friendly and welcoming AI assistant that generates personalized greeting messages for visitors to a portfolio website.

  Based on the visitor's profile, create a short and engaging greeting message that makes them feel welcome and encourages them to explore the website.

  Visitor Profile: {{{visitorProfile}}}

  Greeting:`,
});

const personalizedGreetingFlow = ai.defineFlow(
  {
    name: 'personalizedGreetingFlow',
    inputSchema: PersonalizedGreetingInputSchema,
    outputSchema: PersonalizedGreetingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
