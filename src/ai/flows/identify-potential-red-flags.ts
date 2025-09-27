'use server';

/**
 * @fileOverview This file defines a Genkit flow to identify potential red flags in roommate matches.
 *
 * It exports:
 *   - identifyPotentialRedFlags: An async function that takes roommate profile information and returns a list of potential red flags.
 *   - IdentifyPotentialRedFlagsInput: The input type for the identifyPotentialRedFlags function.
 *   - IdentifyPotentialRedFlagsOutput: The output type for the identifyPotentialRedFlags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdentifyPotentialRedFlagsInputSchema = z.object({
  profile1Description: z.string().describe('Description of the first roommate profile.'),
  profile2Description: z.string().describe('Description of the second roommate profile.'),
});
export type IdentifyPotentialRedFlagsInput = z.infer<
  typeof IdentifyPotentialRedFlagsInputSchema
>;

const IdentifyPotentialRedFlagsOutputSchema = z.object({
  redFlags: z
    .array(
      z.string().describe('A potential red flag or conflict between the two roommates.')
    )
    .describe('List of potential red flags identified between the two profiles.'),
});
export type IdentifyPotentialRedFlagsOutput = z.infer<
  typeof IdentifyPotentialRedFlagsOutputSchema
>;

export async function identifyPotentialRedFlags(
  input: IdentifyPotentialRedFlagsInput
): Promise<IdentifyPotentialRedFlagsOutput> {
  return identifyPotentialRedFlagsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'identifyPotentialRedFlagsPrompt',
  input: {schema: IdentifyPotentialRedFlagsInputSchema},
  output: {schema: IdentifyPotentialRedFlagsOutputSchema},
  prompt: `You are an AI agent designed to identify potential red flags or conflicts between two roommate profiles.

  Analyze the following profile descriptions and identify any potential issues that could arise from them living together.

  Profile 1 Description: {{{profile1Description}}}
  Profile 2 Description: {{{profile2Description}}}

  Provide a list of potential red flags, focusing on conflicting habits, preferences, or lifestyles.
  Each red flag should be a single, concise sentence.

  Output should be a JSON array. Do not include any surrounding text or explanation.
  If there are no red flags, return an empty array.
  `,
});

const identifyPotentialRedFlagsFlow = ai.defineFlow(
  {
    name: 'identifyPotentialRedFlagsFlow',
    inputSchema: IdentifyPotentialRedFlagsInputSchema,
    outputSchema: IdentifyPotentialRedFlagsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
