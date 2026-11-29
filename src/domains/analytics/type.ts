import { AnalyticsEventType } from "./constants"

export type createAnalyticsEventProps = {
    eventType: AnalyticsEventType,

    userId?: string,

    anonymousId?: string,

    sessionId?: string,

    articleId?: string,

    seriesId?: string,

    authorId?: string,

    metadata?: Record<string, unknown>,

    createdAt?: Date
}