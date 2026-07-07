import Article from "../models/Article.js";
import Analytics from "../models/Analytics.js";

// Teacher Dashboard Analytics
export const teacherAnalytics = async (req, res) => {
  try {
    // Total articles created by this teacher
    const articles = await Article.find({ createdBy: req.user._id });

    const articleIds = articles.map((article) => article._id);

    // Analytics for teacher's articles
    const analytics = await Analytics.find({
      articleId: { $in: articleIds },
    }).populate("articleId", "title category");

    const totalViews = analytics.reduce(
      (sum, item) => sum + item.views,
      0
    );

    const totalStudentsRead = new Set(
      analytics.map((item) => item.studentId.toString())
    ).size;

    // Articles vs Views (Bar Chart)
    const articleViews = articles.map((article) => {
      const views = analytics
        .filter(
          (item) =>
            item.articleId &&
            item.articleId._id.toString() === article._id.toString()
        )
        .reduce((sum, item) => sum + item.views, 0);

      return {
        title: article.title,
        views,
      };
    });

    // Category Distribution (Pie Chart)
    const categoryMap = {};

    articles.forEach((article) => {
      categoryMap[article.category] =
        (categoryMap[article.category] || 0) + 1;
    });

    const categoryDistribution = Object.keys(categoryMap).map((key) => ({
      category: key,
      count: categoryMap[key],
    }));

    res.json({
      success: true,
      dashboard: {
        articlesCreated: articles.length,
        totalStudentsRead,
        totalViews,
        articleViews,
        categoryDistribution,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Student Dashboard Analytics
export const studentAnalytics = async (req, res) => {
  try {
    const analytics = await Analytics.find({
      studentId: req.user._id,
    }).populate("articleId", "title category");

    const totalArticlesRead = analytics.length;

    const categoryTime = {};

    analytics.forEach((item) => {
      if (!item.articleId) return;

      const category = item.articleId.category;

      categoryTime[category] =
        (categoryTime[category] || 0) + item.duration;
    });

    const readingTimePerCategory = Object.keys(categoryTime).map((key) => ({
      category: key,
      duration: categoryTime[key],
    }));

    res.json({
      success: true,
      dashboard: {
        totalArticlesRead,
        readingTimePerCategory,
        history: analytics,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};