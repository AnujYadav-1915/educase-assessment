const { pool } = require("../config/db");
const { haversineDistanceKm } = require("../utils/distance");

async function addSchool(req, res) {
  try {
    const { name, address, latitude, longitude } = req.body;

    const insertQuery =
      "INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)";

    const [result] = await pool.execute(insertQuery, [
      name.trim(),
      address.trim(),
      Number(latitude),
      Number(longitude),
    ]);

    return res.status(201).json({
      success: true,
      message: "School added successfully",
      data: {
        id: result.insertId,
        name,
        address,
        latitude: Number(latitude),
        longitude: Number(longitude),
      },
    });
  } catch (error) {
    const errorMessage = error.sqlMessage || error.message || "Unknown database error";

    return res.status(500).json({
      success: false,
      message: "Failed to add school",
      error: errorMessage,
      errorCode: error.code || "DB_ERROR",
    });
  }
}

async function listSchools(req, res) {
  try {
    const userLatitude = Number(req.query.latitude);
    const userLongitude = Number(req.query.longitude);

    const [schools] = await pool.execute(
      "SELECT id, name, address, latitude, longitude FROM schools"
    );

    const schoolsWithDistance = schools
      .map((school) => {
        const distanceKm = haversineDistanceKm(
          userLatitude,
          userLongitude,
          Number(school.latitude),
          Number(school.longitude)
        );

        return {
          ...school,
          distanceKm: Number(distanceKm.toFixed(2)),
        };
      })
      .sort((a, b) => a.distanceKm - b.distanceKm);

    return res.status(200).json({
      success: true,
      count: schoolsWithDistance.length,
      data: schoolsWithDistance,
    });
  } catch (error) {
    const errorMessage = error.sqlMessage || error.message || "Unknown database error";

    return res.status(500).json({
      success: false,
      message: "Failed to list schools",
      error: errorMessage,
      errorCode: error.code || "DB_ERROR",
    });
  }
}

module.exports = {
  addSchool,
  listSchools,
};
