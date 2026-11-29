export const AnalyticsEvents = {
    ARTICLE_IMPRESSION: "article_impression",
    ARTICLE_VIEW: "article_view",
    ARTICLE_PROGRESS: "article_progress",
    ARTICLE_COMPLETE: "article_complete",

    ARTICLE_LIKE: "article_like",
    ARTICLE_SAVE: "article_save",
    ARTICLE_SHARE: "article_share",

    AUTHOR_VIEW: "author_view",
    AUTHOR_FOLLOW: "author_follow",

    SERIES_VIEW: "series_view",

    SEARCH: "search",
    SEARCH_RESULT: "search_result_click",

    EXTERNAL_LINK_CLICK: "external_link_click"
} as const

export type AnalyticsEventType =
    typeof AnalyticsEvents[keyof typeof AnalyticsEvents];