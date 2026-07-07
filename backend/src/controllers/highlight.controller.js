import Highlight from "../models/Highlight.js";

// Save Highlight
export const saveHighlight = async (req, res) => {
  try {
    const { articleId, text, note } = req.body;

    const highlight = await Highlight.create({
      studentId: req.user._id,
      articleId,
      text,
      note,
    });

    res.status(201).json({
      success: true,
      message: "Highlight saved successfully",
      highlight,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Logged-in Student Highlights
export const getMyHighlights = async (req, res) => {
  try {
    const highlights = await Highlight.find({
      studentId: req.user._id,
    })
      .populate("articleId", "title category")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: highlights.length,
      highlights,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Highlight
export const deleteHighlight = async (req, res) => {
  try {
    const highlight = await Highlight.findById(req.params.id);

    if (!highlight) {
      return res.status(404).json({
        success: false,
        message: "Highlight not found",
      });
    }

    if (highlight.studentId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    await highlight.deleteOne();

    res.json({
      success: true,
      message: "Highlight deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};