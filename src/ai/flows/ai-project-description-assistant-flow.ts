'use server';
/**
 * @fileOverview A Genkit flow for an AI assistant that suggests and enhances project descriptions.
 *
 * - generateProjectDescription - A function that generates or enhances a project description based on input criteria.
 * - AiProjectDescriptionAssistantInput - The input type for the generateProjectDescription function.
 * - AiProjectDescriptionAssistantOutput - The return type for the generateProjectDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiProjectDescriptionAssistantInputSchema = z.object({
  keywords: z
    .string()
    .describe(
      'Comma-separated keywords related to the project (e.g., SEO, web development, video production).'n    ),
  projectType: z
    .string()
    .describe('The type of project (e.g., Digital, Media, Livestream).'),
  clientGoals: z
    .string()
    .describe('A brief description of what the client aimed to achieve with the project.'),
  existingDescription: z
    .string()
    .optional()
    .describe(
      'An optional existing description to enhance. If provided, the AI should refine and expand upon it.'
    ),
});
export type AiProjectDescriptionAssistantInput = z.infer<
  typeof AiProjectDescriptionAssistantInputSchema
>;

const AiProjectDescriptionAssistantOutputSchema = z.object({
  enhancedDescription: z
    .string()
    .describe('The AI-generated or enhanced project description.'),
});
export type AiProjectDescriptionAssistantOutput = z.infer<
  typeof AiProjectDescriptionAssistantOutputSchema
>;

export async function generateProjectDescription(
  input: AiProjectDescriptionAssistantInput
): Promise<AiProjectDescriptionAssistantOutput> {
  return aiProjectDescriptionAssistantFlow(input);
}

const aiProjectDescriptionAssistantPrompt = ai.definePrompt({
  name: 'aiProjectDescriptionAssistantPrompt',
  input: {schema: AiProjectDescriptionAssistantInputSchema},
  output: {schema: AiProjectDescriptionAssistantOutputSchema},
  prompt: `You are an expert copywriter specializing in creating compelling and detailed project descriptions for a creative agency. Your goal is to help an admin craft an engaging showcase for their portfolio.

Based on the following criteria, generate or enhance a project description. Focus on highlighting the project's impact, the value delivered to the client, and the unique solutions provided by the agency.

Project Type: {{{projectType}}}
Keywords: {{{keywords}}}
Client Goals: {{{clientGoals}}}

{{#if existingDescription}}
Existing Description (enhance this):
"""{{{existingDescription}}}"""

Carefully refine and expand the provided description, ensuring it is detailed, engaging, and professional, and directly addresses the client's goals and project type.
{{else}}
Generate a detailed and professional project description that addresses the client's goals, incorporates the keywords, and fits the project type.
{{/if}}

Ensure the output is a high-quality, articulate description suitable for a professional portfolio.`,
});

const aiProjectDescriptionAssistantFlow = ai.defineFlow(
  {
    name: 'aiProjectDescriptionAssistantFlow',
    inputSchema: AiProjectDescriptionAssistantInputSchema,
    outputSchema: AiProjectDescriptionAssistantOutputSchema,
  },
  async input => {
    const {output} = await aiProjectDescriptionAssistantPrompt(input);
    return output!;
  }
);
