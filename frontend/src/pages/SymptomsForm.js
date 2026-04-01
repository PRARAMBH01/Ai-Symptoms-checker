import React, { useState } from "react";

function SymptomsForm() {
  const [symptoms, setSymptoms] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("http://localhost:5000/api/symptoms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptoms })
      });
      if (!res.ok) throw new Error("Server error");
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError("Unable to get diagnosis. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section style={{ marginBottom: "1.5rem" }}>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "0.5rem" }}>
        <label htmlFor="symptoms">Describe your symptoms</label>
        <input
          id="symptoms"
          type="text"
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          placeholder="e.g., fever, sore throat, headache"
          style={{ padding: "0.5rem", fontSize: "1rem" }}
          required
        />
        <div>
          <button type="submit" style={{ padding: "0.6rem 1rem" }} disabled={loading}>
            {loading ? "Checking..." : "Check Symptoms"}
          </button>
        </div>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {result && result.diagnosis && (
        <div style={{ marginTop: "1rem", padding: "0.8rem", border: "1px solid #ddd" }}>
          <h3>Diagnosis</h3>
          <p>{result.diagnosis}</p>
          {result.confidence && <p>Confidence: {result.confidence}</p>}
        </div>
      )}
    </section>
  );
}

export default SymptomsForm;
