'use server';
/**
 * @fileOverview A dynamic tagline generator for the hero section of the portfolio website.
 *
 * - generateDynamicTagline - A function that generates a dynamic tagline.
 * - DynamicTaglineInput - The input type for the generateDynamicTagline function.
 * - DynamicTaglineOutput - The return type for the generateDynamicTagline function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DynamicTaglineInputSchema = z.object({
  name: z.string().describe('The name of the portfolio owner.'),
  specialties: z
    .string()
    .describe(
      'A comma-separated list of the portfolio owner\'s technical specialties, such as React, Next.js, TypeScript, Java, JavaScript, and Firebase.'
    ),
});
export type DynamicTaglineInput = z.infer<typeof DynamicTaglineInputSchema>;

const DynamicTaglineOutputSchema = z.object({
  tagline: z.string().describe('A dynamic and engaging tagline.'),
});
export type DynamicTaglineOutput = z.infer<typeof DynamicTaglineOutputSchema>;

export async function generateDynamicTagline(
  input: DynamicTaglineInput
): Promise<DynamicTaglineOutput> {
  return dynamicTaglineFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dynamicTaglinePrompt',
  input: {schema: DynamicTaglineInputSchema},
  output: {schema: DynamicTaglineOutputSchema},
  prompt: `You are a creative marketing expert who specializes in writing engaging taglines.

  Given the following information about a web developer, create a short, modern, and futuristic tagline for their personal portfolio website.

  Name: {{{name}}}
  Specialties: {{{specialties}}}

  The tagline should be no more than 15 words.
  `,
});

const dynamicTaglineFlow = ai.defineFlow(
  {
    name: 'dynamicTaglineFlow',
    inputSchema: DynamicTaglineInputSchema,
    outputSchema: DynamicTaglineOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
