import { AnalyticsEvents } from "@/domains/analytics/constants";
import { useCreateAnalyticsEvent } from "@/domains/analytics/hooks/useCreateAnalyticsEvent";
import { getAnalyticsSessionId } from "@/domains/analytics/utils/getAnalyticsSessionId";
import { useEffect, useRef } from "react";

export const useArticlePageEvent = ({
    articleId,
}: {
    articleId: string
}) => {

    const { mutate } = useCreateAnalyticsEvent()

    const trackedArticleId = useRef<string | null>(null);

    const sessionId = getAnalyticsSessionId();

    // * ARTICLE VIEW
    useEffect(() => {
        if (!articleId) return;

        if (trackedArticleId.current === articleId) {
            return;
        }

        trackedArticleId.current = articleId;


        mutate({
            eventType: AnalyticsEvents.ARTICLE_VIEW,
            articleId: articleId,
            sessionId
        });
    }, [articleId, mutate, sessionId]);


    // * ARTICLE PROGRESS

    /*

    const trackedProgress = useRef<Set<number>>(new Set())
    
    useEffect(() => {
        if (!articleId) return

        const handleScroll = () => {

            const scrollTop = window.scrollY

            const documentHeight =
                document.documentElement.scrollHeight

            const viewportHeight =
                window.innerHeight

            const scrollableHeight =
                documentHeight - viewportHeight

            if (scrollableHeight <= 0) return

            const progress =
                (scrollTop / scrollableHeight) * 100


            const milestones = [25, 50, 75]

            for (const milestone of milestones) {

                if (
                    progress >= milestone &&
                    !trackedProgress.current.has(milestone)
                ) {

                    trackedProgress.current.add(milestone)

                    mutate({
                        eventType: AnalyticsEvents.ARTICLE_PROGRESS,
                        articleId,
                        sessionId,
                        metadata: {
                            progress: milestone,
                        },
                    })
                }
            }


            // Article complete

            if (
                progress >= 95 &&
                !trackedProgress.current.has(95)
            ) {

                trackedProgress.current.add(95)

                mutate({
                    eventType: AnalyticsEvents.ARTICLE_COMPLETE,
                    articleId,
                    sessionId,
                    metadata: {
                        progress: 100,
                    },
                })
            }
        }


        window.addEventListener("scroll", handleScroll)

        return () => {
            window.removeEventListener("scroll", handleScroll)
        }

    }, [articleId, mutate, sessionId])
*/

    //  * ARTICLE COMPLETE

    useEffect(() => {

        if (!articleId) return

        // completion tracking logic

    }, [articleId])

}