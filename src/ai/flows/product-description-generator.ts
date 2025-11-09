'use server';

/**
 * @fileOverview Product Description Generator.
 *
 * This file defines a Genkit flow for generating product descriptions based on
 * minimal input such as product name and category.
 *
 * @param {ProductDescriptionInput} input - The input for the product description generator.
 * @returns {Promise<ProductDescriptionOutput>} - A promise that resolves to the generated product description.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductDescriptionInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  productCategory: z.string().describe('The category of the product.'),
});

export type ProductDescriptionInput = z.infer<typeof ProductDescriptionInputSchema>;

const ProductDescriptionOutputSchema = z.object({
  productDescription: z.string().describe('A compelling description of the product.'),
});

export type ProductDescriptionOutput = z.infer<typeof ProductDescriptionOutputSchema>;

export async function generateProductDescription(
  input: ProductDescriptionInput
): Promise<ProductDescriptionOutput> {
  return productDescriptionFlow(input);
}

const productDescriptionPrompt = ai.definePrompt({
  name: 'productDescriptionPrompt',
  input: {schema: ProductDescriptionInputSchema},
  output: {schema: ProductDescriptionOutputSchema},
  prompt: `You are an expert marketing copywriter. Generate a compelling product description for the following product:

Product Name: {{{productName}}}
Product Category: {{{productCategory}}}

Product Description:`,
});

const productDescriptionFlow = ai.defineFlow(
  {
    name: 'productDescriptionFlow',
    inputSchema: ProductDescriptionInputSchema,
    outputSchema: ProductDescriptionOutputSchema,
  },
  async input => {
    const {output} = await productDescriptionPrompt(input);
    return output!;
  }
);
