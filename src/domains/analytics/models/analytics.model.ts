import { AnalyticsEvents } from "../constants";
import mongoose, { model, models, Schema } from "mongoose";
import { IAnalyticsEvent } from "../interfaces";


const analyticsEventSchema = new Schema<IAnalyticsEvent>(
    {
        eventType: {
            type: String,
            required: true,
            enum: Object.values(AnalyticsEvents)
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

        sessionId: {
            type: String,
            required: true,
        },

        articleId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Article",
            default: null,
        },

        seriesId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Series",
            default: null,
        },

        authorId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
        },

        metadata: {
            type: mongoose.Schema.Types.Mixed,
            default: {},
        },

        createdAt: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: false,
    }
);

analyticsEventSchema.index({
    articleId: 1,
    createdAt: -1,
});

analyticsEventSchema.index({
    authorId: 1,
    createdAt: -1,
});

analyticsEventSchema.index({
    userId: 1,
    createdAt: -1,
});

analyticsEventSchema.index({
    sessionId: 1,
    createdAt: 1,
});

analyticsEventSchema.index({
    eventType: 1,
    createdAt: -1,
});

const AnalyticsEvent =
    models.AnalyticsEvent ||
    model<IAnalyticsEvent>("AnalyticsEvent", analyticsEventSchema);

export default AnalyticsEvent;