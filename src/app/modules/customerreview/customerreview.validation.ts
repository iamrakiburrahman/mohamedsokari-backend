import { z } from 'zod';

const reviewZodSchema = z.object({
     body: z.object({
          rating: z.string({ required_error: 'Rating is required' }),
          comment: z.string({ required_error: 'Comment is required' }),
     }),
});
const updateReviewZodSchema = z.object({
     body: z.object({
          rating: z.string().optional(),
          comment: z.string().optional(),
     }),
});

export const CustomerReviewValidation = { reviewZodSchema, updateReviewZodSchema };
