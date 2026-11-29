import mongoose, { model, models, Schema } from "mongoose";
import { IDailyStats } from "../interfaces";


const dailyStatsSchema = new Schema<IDailyStats>({
    date: {
        type: Date,
        required: true,
    },

    articleId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Article",
        default: null,
    },

    authorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null,
    },

    views: {
        type: Number,
        default: 0,
    },

    uniqueReaders: {
        type: Number,
        default: 0,
    },

    likes: {
        type: Number,
        default: 0,
    },

    saves: {
        type: Number,
        default: 0,
    },

    shares: {
        type: Number,
        default: 0,
    },

    newFollowers: {
        type: Number,
        default: 0,
    },

    completedReads: {
        type: Number,
        default: 0,
    },

    totalReadingTime: {
        type: Number,
        default: 0,
    },

    trafficSources: {
        type: mongoose.Schema.Types.Mixed,
        default: {},
    },
});

const DailyStats = models.DailyStats || model<IDailyStats>('DailyStats', dailyStatsSchema)

export default DailyStats