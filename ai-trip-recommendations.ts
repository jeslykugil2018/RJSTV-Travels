'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing personalized travel destination and package recommendations based on user preferences and historical data.
 *
 * - aiTripRecommendations - A function that accepts user preferences and historical data and returns personalized travel recommendations.
 * - AiTripRecommendationsInput - The input type for the aiTripRecommendations function.
 * - AiTripRecommendationsOutput - The output type for the aiTripRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiTripRecommendationsInputSchema = z.object({
  preferences: z
    .string()
    .describe('User travel preferences, such as preferred destinations, activities, and budget.'),
  historicalData: z
    .string()
    .describe('User historical travel data, including past trips, reviews, and ratings.'),
});
export type AiTripRecommendationsInput = z.infer<typeof AiTripRecommendationsInputSchema>;

const AiTripRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('Personalized travel destination and package recommendations.'),
});
export type AiTripRecommendationsOutput = z.infer<typeof AiTripRecommendationsOutputSchema>;

export async function aiTripRecommendations(input: AiTripRecommendationsInput): Promise<AiTripRecommendationsOutput> {
  return aiTripRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiTripRecommendationsPrompt',
  input: {schema: AiTripRecommendationsInputSchema},
  output: {schema: AiTripRecommendationsOutputSchema},
  prompt: `You are a travel expert providing personalized travel recommendations based on user preferences and historical data.

  Preferences: {{{preferences}}}
  Historical Data: {{{historicalData}}}

  Provide personalized travel destination and package recommendations, automatically refining the output to avoid unsuitable recommendations.`,
});

const aiTripRecommendationsFlow = ai.defineFlow(
  {
    name: 'aiTripRecommendationsFlow',
    inputSchema: AiTripRecommendationsInputSchema,
    outputSchema: AiTripRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
