import axios from "axios";
import { createAnalyticsEventProps } from "../type";

export const analyticsApi = axios.create({
    baseURL: "/api/analytics",
    withCredentials: true
})

export const sendAnalyticsData = async (eventData: createAnalyticsEventProps) => {
    const { data } = await analyticsApi.post('/', eventData)

    return data
}