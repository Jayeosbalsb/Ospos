'use server';

/**
 * @fileOverview An inventory anomaly detection AI agent.
 *
 * - detectInventoryAnomaly - A function that handles the inventory anomaly detection process.
 * - DetectInventoryAnomalyInput - The input type for the detectInventoryAnomaly function.
 * - DetectInventoryAnomalyOutput - The return type for the detectInventoryAnomaly function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectInventoryAnomalyInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  historicalData: z.string().describe('Historical inventory data for the product, including dates and quantities.'),
  recentData: z.string().describe('Recent inventory data for the product.'),
  threshold: z
    .number()
    .optional()
    .default(3)
    .describe(
      'A number indicating how many standard deviations away from the historical mean should be flagged as an anomaly.'
    ),
});
export type DetectInventoryAnomalyInput = z.infer<typeof DetectInventoryAnomalyInputSchema>;

const DetectInventoryAnomalyOutputSchema = z.object({
  isAnomaly: z.boolean().describe('Whether or not the recent inventory data indicates an anomaly.'),
  explanation: z.string().describe('Explanation of why the recent data is flagged as an anomaly or not.'),
});
export type DetectInventoryAnomalyOutput = z.infer<typeof DetectInventoryAnomalyOutputSchema>;

export async function detectInventoryAnomaly(input: DetectInventoryAnomalyInput): Promise<DetectInventoryAnomalyOutput> {
  return detectInventoryAnomalyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectInventoryAnomalyPrompt',
  input: {schema: DetectInventoryAnomalyInputSchema},
  output: {schema: DetectInventoryAnomalyOutputSchema},
  prompt: `You are an expert inventory analyst.

You are provided with the historical and recent inventory data for a product. You will determine if the recent data constitutes an anomaly based on the historical trends.

Consider factors such as seasonality, past trends, and the magnitude of the change.

Product Name: {{{productName}}}
Historical Data: {{{historicalData}}}
Recent Data: {{{recentData}}}

A threshold of {{{threshold}}} is used to determine anomalies. Any data that is this many standard deviations away from the mean should be considered an anomaly.

Is the recent data an anomaly? Explain your reasoning.
`,
});

const detectInventoryAnomalyFlow = ai.defineFlow(
  {
    name: 'detectInventoryAnomalyFlow',
    inputSchema: DetectInventoryAnomalyInputSchema,
    outputSchema: DetectInventoryAnomalyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

