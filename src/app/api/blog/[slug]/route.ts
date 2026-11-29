import { createResponse, StatusCode } from "@/lib/createResponse";
import { dbConnect } from "@/lib/db";
import { generateSlug } from "@/lib/slug-generater";
import { VerifyUser } from "@/lib/verifyUser/userVerification";
import Blog from "@/models/blog_modles/blog.model";
import SeriesBlog from "@/models/series_models/series-blog.model";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
    try {
        const { slug } = await params

        const { user } = await VerifyUser()

        await dbConnect()

        const result = await Blog.aggregate([
            // 1. Get the current blog
            { $match: { slug } },

            // 2. Join with the Users collection to get author details
            {
                $lookup: {
                    from: "users",
                    localField: "author",
                    foreignField: "_id",
                    as: "author"
                }
            },

            { $unwind: "$author" },

            // 2. Look up the "Current" entry in seriesblogs to find the order
            {
                $lookup: {
                    from: "seriesblogs",
                    localField: "_id",
                    foreignField: "blog",
                    as: "currentSeriesEntry"
                }
            },

            { $unwind: { path: "$currentSeriesEntry", preserveNullAndEmptyArrays: true } },

            // 3. Look up the "Next" entry using the order we just found
            {
                $lookup: {
                    from: "seriesblogs",
                    let: {
                        seriesId: "$currentSeriesEntry.series",
                        currentOrder: "$currentSeriesEntry.order"
                    },
                    pipeline: [
                        {
                            $match: {
                                $expr: {
                                    $and: [
                                        { $eq: ["$series", "$$seriesId"] },
                                        { $eq: ["$order", { $add: ["$$currentOrder", 1] }] }
                                    ]
                                }
                            }
                        },
                        // Join with the Blogs collection to get the Title/Image of the next blog
                        {
                            $lookup: {
                                from: "blogs",
                                localField: "blog",
                                foreignField: "_id",
                                as: "blogDetails"
                            }
                        },
                        { $unwind: "$blogDetails" },
                        {
                            $project: {
                                _id: "$blogDetails._id",
                                title: "$blogDetails.title",
                                coverImage: "$blogDetails.coverImage",
                                desc: "$blogDetails.excerpt",
                                slug: "$blogDetails.slug"
                            }
                        }
                    ],
                    as: "nextBlog"
                }
            },

            // 4. Final Cleanup
            {
                $project: {
                    title: 1,
                    content: 1,
                    coverImage: 1,
                    readTime: 1,
                    hook: 1,
                    insights: 1,
                    level: 1,
                    tags: 1,
                    seriesPartOf: 1,
                    author: {
                        _id: 1,
                        avatar: 1,
                        username: 1
                    },
                    nextBlog: { $arrayElemAt: ["$nextBlog", 0] }
                }
            }
        ]);

        // Since aggregate returns an array, take the first element
        const blogData = result[0] || null;

        if (!blogData) {
            return createResponse(
                { success: false, message: "Blog not found" },
                StatusCode.NOT_FOUND
            )
        }


        if (!blogData.author._id.equals(user?._id) || !user) {
            await Blog.findOneAndUpdate({ slug }, { $inc: { views: 1 } });
        }


        return createResponse(
            {
                success: true,
                message: "Blog found",
                data: blogData
            },
            StatusCode.OK
        )

    } catch (error: unknown) {
        console.error("Error getting blog:", error)

        return createResponse(
            {
                success: false,
                message: "Internal Server Error",
            },
            StatusCode.INTERNAL_ERROR
        )
    }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
    try {
        const { slug } = await params

        const { title, content, tags, isPublished, coverImage, seriesPartOf, level, hook, insights } =
            await req.json()

        const auth = await VerifyUser()

        if (!auth.success) {
            return createResponse(
                { success: false, message: "Unauthorized" },
                StatusCode.UNAUTHORIZED
            )
        }

        const userId = auth.user?._id


        await dbConnect()

        const blog = await Blog.findOne({ slug })

        if (!blog) {
            return createResponse(
                { success: false, message: "Blog not found" },
                StatusCode.NOT_FOUND
            )
        }

        // ownership check
        if (blog.author.toString() !== userId) {
            return createResponse(
                { success: false, message: "Forbidden" },
                StatusCode.FORBIDDEN
            )
        }

        // update title
        if (title && title !== blog.title) {
            blog.title = title
            blog.slug = generateSlug(title)
        }

        // update content
        if (content?.blocks?.length) {
            blog.content = content

            const firstBlock = content.blocks.find(
                (b: { type: string }) => b.type === "paragraph"
            )

            blog.excerpt = firstBlock?.data?.text?.slice(0, 150) ?? ""
        }

        // update cover image
        if (coverImage) {
            blog.coverImage = coverImage
        }

        // update tags
        if (tags) {
            blog.tags = Array.isArray(tags) ? tags : []
        }


        // Detect transition from draft -> published and award badges accordingly
        const wasPublished = blog.isPublished;

        // publishing logic
        if (typeof isPublished === "boolean") {
            blog.isPublished = isPublished

            if (isPublished && !blog.publishedAt) {
                blog.publishedAt = new Date()
            }

            if (!isPublished) {
                blog.publishedAt = undefined
            }
        }

        if (seriesPartOf) {

            if (blog.seriesPartOf?.toString() !== seriesPartOf) {

                const oldSeriesId = blog.seriesPartOf

                // Remove from old series if exists
                if (oldSeriesId) {
                    await SeriesBlog.findOneAndUpdate(
                        { series: oldSeriesId, blog: blog._id },
                        { $set: { series: seriesPartOf } }
                    )
                }

                blog.seriesPartOf = seriesPartOf

            }
        }

        if (typeof hook === "string") {
            blog.hook = hook.trim();
        }

        // update level (with enum validation)
        const validLevels = ['Beginner', 'Intermediate', 'Advanced'];
        if (level && validLevels.includes(level)) {
            blog.level = level;
        }

        // update insights
        if (insights) {
            blog.insights = Array.isArray(insights)
                ? insights.filter((i: string) => i.trim())
                : [];
        }

        await blog.save()

        try {
            // If the blog became published in this update, evaluate authoring badges
            if (!wasPublished && blog.isPublished) {
                const totalPublishedArticles = await Blog.countDocuments({ author: blog.author, isPublished: true });

                const thresholds: { [k: number]: string } = {
                    1: 'first-article',
                    5: 'author-5',
                    10: 'author-10',
                    15: 'author-15'
                };

                const badgeId = thresholds[totalPublishedArticles];

                if (badgeId) {
                    const badgeService = await import('@/domains/badges/utils/badgeService');

                    const res = await badgeService.default.awardBadgeToUser(String(blog.author), badgeId);

                    if (!res) {
                        console.warn('Badge awarding skipped:', res);
                    }

                }
            }
        } catch (e) {
            console.warn('Error while awarding badges on publish', e);
        }

        return createResponse(
            {
                success: true,
                message: "Blog Updated Successfully",
                data: blog
            },
            StatusCode.OK
        )
    } catch (error: unknown) {
        console.error("Error updating blog:", error)

        return createResponse(
            {
                success: false,
                message: "Internal Server Error",
            },
            StatusCode.INTERNAL_ERROR
        )
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
    try {
        //Add verify  User
        const auth = await VerifyUser();

        if (!auth.success || !auth.user?._id) {
            return createResponse(
                { success: false, message: "Unauthorized" },
                StatusCode.UNAUTHORIZED
            );
        }
        const userId = auth.user._id;

        await dbConnect()

        const { slug } = await params

        const deletedBlog = await Blog.findOneAndDelete({ slug, author: userId }).lean()


        if (!deletedBlog) {
            return createResponse({ success: false, message: 'Blog not found' }, StatusCode.NOT_FOUND)
        }

        return createResponse({ success: true, message: 'Blog deleted successfully' }, StatusCode.OK)
    } catch (error) {
        console.error("Error while deleting post:", error)

        return createResponse(
            {
                success: false,
                message: "Internal Server Error",
            },

            StatusCode.INTERNAL_ERROR
        )
    }
}