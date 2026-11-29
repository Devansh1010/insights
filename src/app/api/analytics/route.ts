import { trackAnalyticsEvent } from "@/domains/analytics/services/analyticsEvent.services";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
        const body = await req.json()

        return await trackAnalyticsEvent(body);
}