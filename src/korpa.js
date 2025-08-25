// src/Korpa.js
import { useState, useEffect } from "react";
import "./App.css";

function Korpa() {
  const [korpa, setKorpa] = useState([]);

  useEffect(() => {
    const sacuvanaKorpa = localStorage.getItem("korpa");
    if (sacuvanaKorpa) {
      setKorpa(JSON.parse(sacuvanaKorpa));
    }
  }, []);

  const obrisiProizvod = (index) => {
    const novaKorpa = [...korpa];
    novaKorpa.splice(index, 1);
    setKorpa(novaKorpa);
    localStorage.setItem("korpa", JSON.stringify(novaKorpa));
  };

  const ukupno = korpa.reduce((sum, p) => {
    const cijena = parseFloat(p.cijena.replace(",", "."));
    return sum + cijena;
  }, 0);

  const naruci = () => {
    alert("Narudžba uspješno poslata!");
    localStorage.removeItem("korpa");
    setKorpa([]);
  };

  return (
  <div style={{ display: "flex", justifyContent: "flex-end", paddingTop: "60px", minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
    <div style={{
      width: "50%",
      backgroundColor: "white",
      boxShadow: "-2px 0 5px rgba(0,0,0,0.1)",
      padding: "30px",
      overflowY: "auto"
    }}>
      <h2 className="naslov">Vaša korpa</h2>
      {korpa.length === 0 ? (
        <p style={{ padding: "20px" }}>Korpa je prazna.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {korpa.map((p, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                border: "1px solid #ddd",
                padding: "10px",
                borderRadius: "10px",
                backgroundColor: "#fafafa"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                <img src={p.slika} alt={p.naziv} style={{ width: "60px", borderRadius: "5px" }} />
                <div>
                  <p><b>{p.naziv}</b> (Broj: {p.broj})</p>
                  <p style={{ fontWeight: "bold" }}>{p.cijena}</p>
                </div>
              </div>
              <button onClick={() => obrisiProizvod(i)} style={{
                backgroundColor: "#ff4d4d",
                color: "white",
                border: "none",
                borderRadius: "5px",
                padding: "10px",
                cursor: "pointer"
              }}>
                Obriši
              </button>
            </div>
          ))}
          <hr style={{ margin: "20px 0" }} />
          <p style={{ fontSize: "20px", fontWeight: "bold" }}>Ukupno za naplatu: {ukupno.toFixed(2)} KM</p>
          <button onClick={naruci} className="dugmeNaruci">NARUČI</button>
        </div>
      )}
    </div>
  </div>
);
}

export default Korpa;

