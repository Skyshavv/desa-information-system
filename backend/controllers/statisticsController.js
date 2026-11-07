
const db = require("../config/database");

const getDashboardStatistics = async (req, res) => {
  try {
    const [adminResult] = await db.query(
      "SELECT COUNT(*) AS total FROM admins"
    );

    const [announcementResult] = await db.query(
      "SELECT COUNT(*) AS total FROM announcements WHERE status = 'published'"
    );

    const [activityResult] = await db.query(
      "SELECT COUNT(*) AS total FROM activities"
    );

    const [visitorResult] = await db.query(
      "SELECT COUNT(DISTINCT visitor_id) AS total FROM visitor_logs"
    );

    res.status(200).json({
      success: true,
      data: {
        totalAdmins: Number(adminResult[0].total),
        totalAnnouncements: Number(announcementResult[0].total),
        totalActivities: Number(activityResult[0].total),
        totalVisitors: Number(visitorResult[0].total),
      },
    });
  } catch (error) {
    console.error("Gagal mengambil statistik dashboard:", error);

    res.status(500).json({
      success: false,
      message: "Gagal mengambil statistik dashboard.",
    });
  }
};

module.exports = { getDashboardStatistics };
