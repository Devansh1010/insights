import { useMutation } from "@tanstack/react-query";
import { sendAnalyticsData } from "../axios/analytics.axios";
import { createAnalyticsEventProps } from "../type";

export const useCreateAnalyticsEvent = () => {
    const mutation = useMutation({
        mutationFn: (data: createAnalyticsEventProps) => sendAnalyticsData(data),
    });

    return mutation
}