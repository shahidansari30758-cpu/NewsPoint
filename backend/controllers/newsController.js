
import News from "../models/News.js";
import Category from "../models/Category.js";
import mongoose from "mongoose";

// Generate Slug
const generateSlug = (title) => {
    return title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
};


// CREATE NEWS
export const createNews = async (req, res) => {
    try {
        const {
            title,
            summary,
            content,
            thumbnail,
            category,
            tags,
            status,
            isFeatured
        } = req.body;

        // Required fields validation
        if (!title || !summary || !content || !category || !thumbnail) {
            return res.status(400).json({
                success: false,
                message: "Title, summary, content, category and thumbnail are required"
            });
        }

        // Category ID validation
        if (!mongoose.isValidObjectId(category)) {
            return res.status(400).json({
                success: false,
                message: "Invalid category ID"
            });
        }
        if (
            status &&
            !["draft", "published", "archived"].includes(status)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid news status"
            });
        }

        // Check category
        const categoryExists = await Category.findById(category);

        if (!categoryExists) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        // Generate slug
        const slug = generateSlug(title);

        const existingNews = await News.findOne({ slug });

        if (existingNews) {
            return res.status(400).json({
                success: false,
                message: "News with this title already exists"
            });
        }

        // Create news
        const news = await News.create({
            title,
            slug,
            summary,
            content,
            thumbnail,
            category,
            author: req.user.id,
            tags: tags || [],
            status: status || "draft",
            isFeatured: isFeatured || false,
            publishedAt: status === "published" ? new Date() : null
        });
        return res.status(201).json({
            success: true,
            message: "News created successfully",
            news
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET ALL NEWS
export const getAllNews = async (req, res) => {
    try {
        // Pagination
        const page = req.query.page === undefined ? 1 : Number(req.query.page);
        const limit = req.query.limit === undefined ? 10 : Number(req.query.limit);

        // Pagination validation
        if (
            !Number.isInteger(page) ||
            !Number.isInteger(limit) ||
            page < 1 ||
            limit < 1 ||
            limit > 100
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid page or limit. Limit must be between 1 and 100."
            });
        }

        const skip = (page - 1) * limit;

        const featured = req.query.featured;
        const search = req.query.search || "";
        const category = req.query.category || "";

        // Filter object
        const filter = {};
        // Public API: Only published news
        filter.status = "published";

        // Featured filter
        if (featured !== undefined) {
            if (!["true", "false"].includes(featured)) {
                return res.status(400).json({
                    success: false,
                    message: "Featured must be true or false"
                });
            }

            filter.isFeatured = featured === "true";
        }

        // Search filter
        if (search) {

            const categories = await Category.find({
                name: { $regex: search, $options: "i" }
            }).select("_id");

            const categoryIds = categories.map((item) => item._id);

            filter.$or = [
                { title: { $regex: search, $options: "i" } },
                { summary: { $regex: search, $options: "i" } },
                { content: { $regex: search, $options: "i" } },
                { category: { $in: categoryIds } }
            ];
        }

        // Category filter
        if (category) {
            if (!mongoose.isValidObjectId(category)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid category ID"
                });
            }

            filter.category = category;
        }



        // Total news count
        const totalNews = await News.countDocuments(filter);

        // Get news
        const news = await News.find(filter)
            .populate("category", "name slug")
            .populate("author", "name email")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        return res.status(200).json({
            success: true,
            totalNews,
            totalPages: Math.ceil(totalNews / limit),
            currentPage: page,
            news
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET ALL ADMIN NEWS
export const getAdminNews = async (req, res) => {
    try {
        // Pagination
        const page = req.query.page === undefined ? 1 : Number(req.query.page);
        const limit = req.query.limit === undefined ? 10 : Number(req.query.limit);

        // Pagination validation
        if (
            !Number.isInteger(page) ||
            !Number.isInteger(limit) ||
            page < 1 ||
            limit < 1 ||
            limit > 100
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid page or limit. Limit must be between 1 and 100."
            });
        }

        const skip = (page - 1) * limit;

        const featured = req.query.featured;
        const search = req.query.search || "";
        const category = req.query.category || "";
        const status = req.query.status || "";

        // Filter object
        const filter = {};

        // Featured filter
        if (featured !== undefined) {
            if (!["true", "false"].includes(featured)) {
                return res.status(400).json({
                    success: false,
                    message: "Featured must be true or false"
                });
            }

            filter.isFeatured = featured === "true";
        }

        // Search filter
        if (search) {
            filter.title = {
                $regex: search,
                $options: "i"
            };
        }

        // Category filter
        if (category) {
            if (!mongoose.isValidObjectId(category)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid category ID"
                });
            }

            filter.category = category;
        }

        // Status filter
        if (status) {
            if (!["draft", "published", "archived"].includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid news status"
                });
            }

            filter.status = status;
        }

        // Total news count
        const totalNews = await News.countDocuments(filter);

        // Get all news
        const news = await News.find(filter)
            .populate("category", "name slug")
            .populate("author", "name email")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        return res.status(200).json({
            success: true,
            totalNews,
            totalPages: Math.ceil(totalNews / limit),
            currentPage: page,
            news
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET ALL featurd news
export const getFeaturedNews = async (req, res) => {
    try {

        const news = await News.find({
            status: "published",
            isFeatured: true
        })
            .populate("category", "name slug")
            .populate("author", "name")
            .sort({ publishedAt: -1 })
            .limit(5);

        return res.status(200).json({
            success: true,
            totalNews: news.length,
            news
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// get populernews
export const getPopularNews = async (req, res) => {
    try {

        const news = await News.find({
            status: "published"
        })
            .populate("category", "name slug")
            .populate("author", "name")
            .sort({ views: -1, publishedAt: -1 })
            .limit(5);

        return res.status(200).json({
            success: true,
            totalNews: news.length,
            news
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};




// GET SINGLE NEWS

export const getSingleNews = async (req, res) => {
    try {
        const newsId = req.params.id;

        // Validate news ID
        if (!mongoose.isValidObjectId(newsId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid news ID"
            });
        }

        // Public users can access only published news
        const news = await News.findOneAndUpdate(
            {
                _id: newsId,
                status: "published"
            },
            { $inc: { views: 1 } },
            { new: true }
        )
            .populate("category", "name slug")
            .populate("author", "name email");

        if (!news) {
            return res.status(404).json({
                success: false,
                message: "News not found"
            });
        }

        return res.status(200).json({
            success: true,
            news
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET admin SINGLE NEWS
export const getAdminSingleNews = async (req, res) => {
    try {
        const newsId = req.params.id;

        // Validate news ID
        if (!mongoose.isValidObjectId(newsId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid news ID"
            });
        }

        // Admin can access all news
        const news = await News.findById(newsId)
            .populate("category", "name slug")
            .populate("author", "name email");

        if (!news) {
            return res.status(404).json({
                success: false,
                message: "News not found"
            });
        }

        return res.status(200).json({
            success: true,
            news
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};




// UPDATE NEWS
export const updateNews = async (req, res) => {
    try {
        const newsId = req.params.id;

        // Validate news ID
        if (!mongoose.isValidObjectId(newsId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid news ID"
            });
        }

        // Find existing news
        const existingNews = await News.findById(newsId);

        if (!existingNews) {
            return res.status(404).json({
                success: false,
                message: "News not found"
            });
        }

        // Allowed fields
        const allowedFields = [
            "title",
            "summary",
            "content",
            "thumbnail",
            "category",
            "tags",
            "status",
            "isFeatured"
        ];

        const updateData = {};
        const body = req.body || {};

        allowedFields.forEach((field) => {
            if (body[field] !== undefined) {
                updateData[field] = body[field];
            }
        });
        // Empty update validation
        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields provided for update"
            });
        }

        // Category validation
        if (updateData.category) {
            if (!mongoose.isValidObjectId(updateData.category)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid category ID"
                });
            }

            const categoryExists = await Category.findById(updateData.category);

            if (!categoryExists) {
                return res.status(404).json({
                    success: false,
                    message: "Category not found"
                });
            }
        }

        // Status validation
        if (
            updateData.status &&
            !["draft", "published", "archived"].includes(updateData.status)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid news status"
            });
        }
        // Publishing date management
        if (updateData.status) {

            if (updateData.status === "published") {

                if (existingNews.status !== "published") {
                    updateData.publishedAt = new Date();
                }

            } else if (updateData.status === "draft") {

                updateData.publishedAt = null;

            }
        }

        // Generate slug if title changes
        if (updateData.title) {
            const slug = generateSlug(updateData.title);

            const slugExists = await News.findOne({
                slug,
                _id: { $ne: newsId }
            });

            if (slugExists) {
                return res.status(400).json({
                    success: false,
                    message: "News with this title already exists"
                });
            }

            updateData.slug = slug;
        }

        // Update news
        const updatedNews = await News.findByIdAndUpdate(
            newsId,
            updateData,
            { new: true, runValidators: true }
        )
            .populate("category", "name slug")
            .populate("author", "name email");

        return res.status(200).json({
            success: true,
            message: "News updated successfully",
            news: updatedNews
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// DELETE NEWS
export const deleteNews = async (req, res) => {
    try {
        const newsId = req.params.id;

        // Validate news ID
        if (!mongoose.isValidObjectId(newsId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid news ID"
            });
        }

        // Find and delete news
        const deletedNews = await News.findByIdAndDelete(newsId);

        if (!deletedNews) {
            return res.status(404).json({
                success: false,
                message: "News not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "News deleted successfully",
            news: deletedNews
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
