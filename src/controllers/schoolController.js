const db = require('../config/db');
const { calculateDistance } = require('../utils/distance');

// Add a new school
const addSchool = async (req, res) => {
  try {
    const { name, address, latitude, longitude } = req.body;

    const query = 'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)';
    const [result] = await db.execute(query, [name, address, latitude, longitude]);

    return res.status(201).json({
      message: 'School added successfully',
      schoolId: result.insertId
    });
  } catch (error) {
    console.error('Error adding school:', error);
    return res.status(500).json({ error: 'Database error occurred' });
  }
};

// List all schools sorted by distance from specified user coordinates
const listSchools = async (req, res) => {
  try {
    const userLat = parseFloat(req.query.latitude);
    const userLon = parseFloat(req.query.longitude);

    const [rows] = await db.execute('SELECT * FROM schools');

    const schoolsWithDistance = rows.map((school) => {
      const distance = calculateDistance(
        userLat,
        userLon,
        parseFloat(school.latitude),
        parseFloat(school.longitude)
      );

      return {
        ...school,
        distance: parseFloat(distance.toFixed(2))
      };
    });

    schoolsWithDistance.sort((a, b) => a.distance - b.distance);

    return res.status(200).json(schoolsWithDistance);
  } catch (error) {
    console.error('Error fetching schools:', error);
    return res.status(500).json({ error: 'Failed to fetch schools' });
  }
};

module.exports = {
  addSchool,
  listSchools
};

