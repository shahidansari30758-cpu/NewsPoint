
import mongoose from "mongoose";

const newsSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },

    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },

    summary: {
        type: String,
        required: true
    },

    content: {
        type: String,
        required: true
    },

    thumbnail: {
        type: String,
        required: true
    },

    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
    },

    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    tags: {
        type: [String],
        default: []
    },

    status: {
        type: String,
        enum: ["draft", "published", "archived"],
        default: "draft"
    },

    isFeatured: {
        type: Boolean,
        default: false
    },

    views: {
        type: Number,
        default: 0
    },

    publishedAt: {
        type: Date,
        default: null
    }

}, {
    timestamps: true
});

const News = mongoose.model("News", newsSchema);

export default News;