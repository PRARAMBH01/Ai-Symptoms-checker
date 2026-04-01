const fetch = require("node-fetch");

exports.checkSymptoms = async (req, res) => {
  const { symptoms } = req.body;
  if (!symptoms) return res.status(400).json({ error: "Symptoms required" });

  try {
    const djangoUrl = process.env.DJANGO_API_URL || "http://localhost:8000/api/check-symptoms/";
    const response = await fetch(djangoUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ symptoms })
    });

    if (!response.ok) {
      const text = await response.text();
      return res.status(502).json({ error: "Django API error", details: text });
    }

    const data = await response.json();

    // Optionally store to MongoDB here using models (omitted for brevity)
    return res.json(data);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
