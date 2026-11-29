import { createResponse, StatusCode } from "@/lib/createResponse";
import AnalyticsEvent from "../models/analytics.model";
import { analyticsEventValidation } from "../validators/analyticsEvent";
import { VerifyUser } from "@/lib/verifyUser/userVerification";
import { createAnalyticsEventProps } from "../type";
import Blog from "@/models/blog_modles/blog.model";
import Series from "@/models/series_models/series.model";

export const trackAnalyticsEvent = async (
    data: createAnalyticsEventProps
) => {
    try {

        if (!data) {
            return createResponse({
                success: false,
                message: "Data required"
            }, StatusCode.BAD_REQUEST);
        }

        const { user } = await VerifyUser();

        const analyticsEventData = {
            ...data,

            ...(user?._id && {
                userId: user._id
            }),
        };

        if (analyticsEventData.articleId) {
            const article = await Blog.findById(analyticsEventData.articleId)
                .select('author')
                .lean()

            if (!article || !article.author) {
                return createResponse({
                    success: false,
                    message: "Article not found"
                }, StatusCode.BAD_REQUEST);
            }

            analyticsEventData.authorId = article.author.toString()
        }

        if (analyticsEventData.seriesId) {
            const series = await Series.findById(analyticsEventData.seriesId)
                .select('author')
                .lean()

            if (!series || !series.author) {
                return createResponse({
                    success: false,
                    message: "Series not found"
                }, StatusCode.BAD_REQUEST);
            }

            analyticsEventData.authorId = series.author.toString()
        }

        const validatedData =
            analyticsEventValidation.parse(analyticsEventData);

        const event =
            await AnalyticsEvent.create(validatedData);

        if (!event) {
            return createResponse({
                success: false,
                message: "Event not created"
            }, StatusCode.CONFLICT);
        }

        return createResponse({
            success: true,
            message: "Event created successfully"
        }, StatusCode.OK);

    } catch (error) {

        console.error("Analytics tracking error:", error);

        return createResponse({
            success: false,
            message: "Internal Error Occured"
        }, StatusCode.INTERNAL_ERROR);
    }
};