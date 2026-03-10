'use server';
/**
 * @fileOverview A Genkit flow for analyzing lead inquiries.
 *
 * - analyzeLeadInquiry - A function that analyzes a lead's message, summarizes it, and suggests a project category.
 * - LeadInquiryAnalyzerInput - The input type for the analyzeLeadInquiry function.
 * - LeadInquiryAnalyzerOutput - The return type for the analyzeLeadInquiry function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LeadInquiryAnalyzerInputSchema = z.object({
  message: z.string().describe("The lead's inquiry message."),
});
export type LeadInquiryAnalyzerInput = z.infer<typeof LeadInquiryAnalyzerInputSchema>;

const LeadInquiryAnalyzerOutputSchema = z.object({
  summary: z.string().describe("A concise summary of the lead's inquiry."),
  suggestedCategory: z
    .enum(['Digital', 'Media', 'Livestream'])
    .describe('The primary project category suggested for the lead (Digital, Media, or Livestream).'),
});
export type LeadInquiryAnalyzerOutput = z.infer<typeof LeadInquiryAnalyzerOutputSchema>;

export async function analyzeLeadInquiry(
  input: LeadInquiryAnalyzerInput
): Promise<LeadInquiryAnalyzerOutput> {
  return leadInquiryAnalyzerFlow(input);
}

const leadInquiryAnalyzerPrompt = ai.definePrompt({
  name: 'leadInquiryAnalyzerPrompt',
  input: {schema: LeadInquiryAnalyzerInputSchema},
  output: {schema: LeadInquiryAnalyzerOutputSchema},
  prompt: `You are an AI assistant for Koncepts, an agency specializing in Digital, Media, and Livestream solutions.
Your task is to analyze a lead's inquiry message, provide a concise summary, and suggest the most relevant primary project category from the following options:

- Digital: Relates to web development, app development, SEO, PPC, and general online presence.
- Media: Relates to cinematic production, commercial photography, video editing, and visual content creation.
- Livestream: Relates to multi-camera live event production, broadcasting, and streaming solutions.

Use the provided lead inquiry message below to generate the summary and category.

Lead Inquiry Message: """{{{message}}}"""
`,
});

const leadInquiryAnalyzerFlow = ai.defineFlow(
  {
    name: 'leadInquiryAnalyzerFlow',
    inputSchema: LeadInquiryAnalyzerInputSchema,
    outputSchema: LeadInquiryAnalyzerOutputSchema,
  },
  async input => {
    const {output} = await leadInquiryAnalyzerPrompt(input);
    return output!;
  }
);
