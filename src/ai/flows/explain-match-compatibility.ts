'use server';

/**
 * @fileOverview Provides AI-generated explanations for roommate match compatibility.
 *
 * - explainMatchCompatibility - A function that generates explanations for why two roommate profiles are compatible.
 * - ExplainMatchCompatibilityInput - The input type for the explainMatchCompatibility function.
 * - ExplainMatchCompatibilityOutput - The return type for the explainMatchCompatibility function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainMatchCompatibilityInputSchema = z.object({
  profile1: z.string().describe('The JSON string of the first roommate profile.'),
  profile2: z.string().describe('The JSON string of the second roommate profile.'),
});
export type ExplainMatchCompatibilityInput = z.infer<
  typeof ExplainMatchCompatibilityInputSchema
>;

const ExplainMatchCompatibilityOutputSchema = z.object({
  explanation: z.string().describe('The AI-generated explanation of why the two profiles are compatible.'),
});
export type ExplainMatchCompatibilityOutput = z.infer<
  typeof ExplainMatchCompatibilityOutputSchema
>;

export async function explainMatchCompatibility(
  input: ExplainMatchCompatibilityInput
): Promise<ExplainMatchCompatibilityOutput> {
  return explainMatchCompatibilityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainMatchCompatibilityPrompt',
  input: {schema: ExplainMatchCompatibilityInputSchema},
  output: {schema: ExplainMatchCompatibilityOutputSchema},
  prompt: `You are an AI roommate matchmaker. You are given two roommate profiles, and you must explain why they are compatible. Be concise.

Profile 1: {{{profile1}}}
Profile 2: {{{profile2}}}`,
});

const explainMatchCompatibilityFlow = ai.defineFlow(
  {
    name: 'explainMatchCompatibilityFlow',
    inputSchema: ExplainMatchCompatibilityInputSchema,
    outputSchema: ExplainMatchCompatibilityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
