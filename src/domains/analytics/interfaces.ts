import { Schema } from "mongoose";
import { AnalyticsEventType } from "./constants";

export interface IAnalyticsEvent {
    eventType: AnalyticsEventType,

    userId: Schema.Types.ObjectId,

    anonymousId: string,

    sessionId: string,

    articleId: Schema.Types.ObjectId,

    seriesId: Schema.Types.ObjectId,

    authorId: Schema.Types.ObjectId,

    metadata: Record<string, unknown>,

    createdAt: Date
}

export interface IReadingSession {

    sessionId: string,

    userId: Schema.Types.ObjectId | null,

    anonymousId: string | null,

    articleId: Schema.Types.ObjectId,

    startedAt: Date

    lastActiveAt: Date

    activeReadingTime: number

    maxScrollPercent: number

    completed: boolean

    lastSectionId: string | null

    exitReason: string | null

}

export interface IDailyStats {

    date: Date

    articleId: Schema.Types.ObjectId | null,

    authorId: Schema.Types.ObjectId | null,

    views: number,

    uniqueReaders: number,

    likes: number,

    saves: number,

    shares:number,

    newFollowers: number,

    completedReads: number,

    totalReadingTime: number,

    trafficSources: Record<string, unknown>,

}