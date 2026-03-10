'use server';
/**
 * @fileOverview This file provides a Genkit flow to generate a personalized email response for a lead.
 *
 * - generateLeadResponse - A function that handles the generation of the lead response email.
 * - AiLeadResponseGeneratorInput - The input type for the generateLeadResponse function.
 * - AiLeadResponseGeneratorOutput - The return type for the generateLeadResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiLeadResponseGeneratorInputSchema = z.object({
  leadName: z.string().describe("The name of the lead."),
  leadEmail: z.string().email().describe("The email address of the lead."),
  projectType: z.string().describe("The type of project the lead is interested in."),
  leadMessage: z.string().describe("The message or inquiry from the lead."),
  agencyName: z.string().describe("The name of the agency."),
  agencyTagline: z.string().describe("The tagline of the agency."),
  agencyContactEmail: z.string().email().describe("The contact email address of the agency."),
  agencyTone: z.string().describe("The desired tone for the email response (e.g., professional, friendly, client-focused)."),
});
export type AiLeadResponseGeneratorInput = z.infer<typeof AiLeadResponseGeneratorInputSchema>;

const AiLeadResponseGeneratorOutputSchema = z.object({
  subject: z.string().describe("The subject line of the drafted email."),
  body: z.string().describe("The body content of the drafted email."),
});
export type AiLeadResponseGeneratorOutput = z.infer<typeof AiLeadResponseGeneratorOutputSchema>;

export async function generateLeadResponse(input: AiLeadResponseGeneratorInput): Promise<AiLeadResponseGeneratorOutput> {
  return aiLeadResponseGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'leadResponseGeneratorPrompt',
  input: {schema: AiLeadResponseGeneratorInputSchema},
  output: {schema: AiLeadResponseGeneratorOutputSchema},
  prompt: `You are an AI assistant for {{agencyName}}, an agency with the tagline: "{{agencyTagline}}".
Your task is to draft a personalized initial email response to a potential client based on their inquiry.

Here are the details:

Lead Name: {{{leadName}}}
Lead Email: {{{leadEmail}}}
Project Type: {{{projectType}}}
Lead Message: """{{{leadMessage}}}"""

Agency Tone: {{{agencyTone}}}

Draft an email with a clear subject line and a polite, professional body. The email should:
1. Acknowledge their inquiry and refer to their project type.
2. Express enthusiasm for their interest in {{agencyName}}.
3. Briefly mention {{agencyName}}'s expertise or {{agencyTagline}}.
4. Suggest a clear next step, such as scheduling a brief call to discuss their needs in more detail.
5. Include a professional closing with {{agencyName}}'s contact email ({{agencyContactEmail}}).

Do not include any placeholders like [Your Name] or [Agency Phone Number].

Provide the response in JSON format with 'subject' and 'body' fields.
`,
});

const aiLeadResponseGeneratorFlow = ai.defineFlow(
  {
    name: 'aiLeadResponseGeneratorFlow',
    inputSchema: AiLeadResponseGeneratorInputSchema,
    outputSchema: AiLeadResponseGeneratorOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
