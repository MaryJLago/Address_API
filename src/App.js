import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [regions, setRegions] = useState([]);
  const [provinces, setProvinces] = useState([]);
  const [cities, setCities] = useState([]);
  const [barangays, setBarangays] = useState([]);

  const [selectedRegion, setSelectedRegion] = useState("");
  const [selectedProvince, setSelectedProvince] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedBarangay, setSelectedBarangay] = useState("");

  // Fetch all regions
  useEffect(() => {
    fetch("https://psgc.gitlab.io/api/regions/")
      .then((res) => res.json())
      .then((data) => setRegions(data))
      .catch((err) => console.error("Error loading regions:", err));
  }, []);

  // Fetch provinces or Metro Manila
  useEffect(() => {
    if (!selectedRegion) {
      setProvinces([]);
      setCities([]);
      setBarangays([]);
      return;
    }

    if (selectedRegion === "130000000") {
      setProvinces([{ code: "MM01", name: "Metro Manila" }]);
    } else {
      fetch(`https://psgc.gitlab.io/api/regions/${selectedRegion}/provinces/`)
        .then((res) => res.json())
        .then((data) => setProvinces(data))
        .catch((err) => console.error("Error loading provinces:", err));
    }
  }, [selectedRegion]);

  // Fetch cities
  useEffect(() => {
    if (!selectedProvince) return;

    if (selectedProvince === "MM01") {
      fetch(`https://psgc.gitlab.io/api/regions/130000000/cities-municipalities/`)
        .then((res) => res.json())
        .then((data) => setCities(data));
    } else {
      fetch(`https://psgc.gitlab.io/api/provinces/${selectedProvince}/cities-municipalities/`)
        .then((res) => res.json())
        .then((data) => setCities(data));
    }
  }, [selectedProvince]);

  // Fetch barangays
  useEffect(() => {
    if (!selectedCity) return;

    fetch(`https://psgc.gitlab.io/api/cities-municipalities/${selectedCity}/barangays/`)
      .then((res) => res.json())
      .then((data) => setBarangays(data));
  }, [selectedCity]);

  return (
    <div className="app-container">
      <h2>📍 Philippine Address Selector</h2>

      <div className="section">
        <label>Region:</label>
        <select value={selectedRegion} onChange={(e) => {
          setSelectedRegion(e.target.value);
          setSelectedProvince("");
          setSelectedCity("");
          setSelectedBarangay("");
        }}>
          <option value="">-- Select Region --</option>
          {regions.map((r) => <option key={r.code} value={r.code}>{r.name}</option>)}
        </select>
      </div>

      <div className="section">
        <label>Province:</label>
        <select value={selectedProvince} onChange={(e) => {
          setSelectedProvince(e.target.value);
          setSelectedCity("");
          setSelectedBarangay("");
        }}>
          <option value="">-- Select Province --</option>
          {provinces.map((p) => <option key={p.code} value={p.code}>{p.name}</option>)}
        </select>
      </div>

      <div className="section">
        <label>City/Municipality:</label>
        <select value={selectedCity} onChange={(e) => {
          setSelectedCity(e.target.value);
          setSelectedBarangay("");
        }}>
          <option value="">-- Select City/Municipality --</option>
          {cities.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
        </select>
      </div>

      <div className="section">
        <label>Barangay:</label>
        <select value={selectedBarangay} onChange={(e) => setSelectedBarangay(e.target.value)}>
          <option value="">-- Select Barangay --</option>
          {barangays.map((b) => <option key={b.code} value={b.code}>{b.name}</option>)}
        </select>
      </div>

      {selectedBarangay && (
        <div className="result">
          <h3>✅ Selected Address:</h3>
          <p>
            Region: {regions.find(r => r.code === selectedRegion)?.name}<br />
            Province: {provinces.find(p => p.code === selectedProvince)?.name}<br />
            City/Municipality: {cities.find(c => c.code === selectedCity)?.name}<br />
            Barangay: {barangays.find(b => b.code === selectedBarangay)?.name}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;