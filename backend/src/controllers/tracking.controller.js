import Analytics from "../models/Analytics.js";

// Track article view & reading time
export const trackReading = async (req, res) => {
  try {
    const { articleId, duration } = req.body;

    let analytics = await Analytics.findOne({
      articleId,
      studentId: req.user._id,
    });

    if (!analytics) {
      analytics = await Analytics.create({
        articleId,
        studentId: req.user._id,
        views: 1,
        duration: duration || 0,
      });
    } else {
      analytics.views += 1;
      analytics.duration += duration || 0;
      await analytics.save();
    }

    res.status(200).json({
      success: true,
      message: "Tracking updated successfully",
      analytics,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};