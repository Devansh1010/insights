import { z } from "zod";

export const analyticsEventValidation = z.object({
    eventType: z.string(),

    userId: z.string().optional().nullable(),

    anonymousId: z.string().optional().nullable(),

    sessionId: z.string().min(1),

    articleId: z.string().optional().nullable(),

    seriesId: z.string().optional().nullable(),

    authorId: z.string().optional().nullable(),

    metadata: z.record(z.string(), z.unknown()).optional(),
});