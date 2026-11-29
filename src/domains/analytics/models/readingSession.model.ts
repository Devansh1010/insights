import mongoose, { model, models, Schema } from "mongoose";
import { IReadingSession } from "../interfaces";


const readingSessionSchema = new Schema<IReadingSession>(
    {
        sessionId: {
            type: String,
            required: true,
            index: true,
        },

        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
        },

        anonymousId: {
            type: String,
            default: null,
        },

        articleId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Article",
            required: true,
        },

        startedAt: {
            type: Date,
            default: Date.now,
        },

        lastActiveAt: {
            type: Date,
            default: Date.now,
        },

        activeReadingTime: {
            type: Number,
            default: 0,
        },

        maxScrollPercent: {
            type: Number,
            default: 0,
        },

        completed: {
            type: Boolean,
            default: false,
        },

        lastSectionId: {
            type: String,
            default: null,
        },

        exitReason: {
            type: String,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

const ReadingSession = models.ReadingSession || model<IReadingSession>('ReadingSession', readingSessionSchema)

export default ReadingSession