// src/Narudzba.js
import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";

function Narudzba() {
  const [korpa, setKorpa] = useState([]);
  const formRef = useRef();

  useEffect(() => {
    const sacuvana = localStorage.getItem("korpa");
    if (sacuvana) setKorpa(JSON.parse(sacuvana));
  }, []);

  const ukupno = korpa.reduce((s, p) => s + parseFloat(p.cijena.replace(",", ".")), 0).toFixed(2);

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_hh6z0ab",     // ← zamijeni
      "template_grw1e0d",    // ← zamijeni
      formRef.current,
      "prBtwBUeimDrMlA5f"      // ← zamijeni
    ).then(
      () => {
        alert("Narudžba uspješno poslata!");

        // Očisti korpu
        localStorage.removeItem("korpa");
        setKorpa([]);
        window.dispatchEvent(new Event("storage"));

        // Očisti formu
        formRef.current.reset();
      },
      (error) => {
        alert("Greška pri slanju: " + error.text);
      }
    );
  };

  return (
    <div className="pocetna">
     <div className="podaciNarudzbe">
       <h2>Unesite podatke za narudžbu:</h2>

      <form ref={formRef} onSubmit={handleSubmit} className="narudzba-forma">
        <input type="text" name="ime" placeholder="Ime i prezime" required />
        <input type="text" name="adresa" placeholder="Adresa" required />
        <input type="text" name="grad" placeholder="Grad" required />
        <input type="tel" name="telefon" placeholder="Telefon" required />
        <input type="email" name="email" placeholder="E-mail" required />

        {/* Sakriveno polje sa narudžbom */}
        <textarea
          name="narudzba"
          readOnly
          hidden
          value={
            korpa.map(p => `- ${p.naziv} (${p.broj}) - ${p.cijena}`).join("\n") +
            `\nUkupno: ${ukupno} KM`
          }
        />

        <button type="submit">Potvrdi narudžbu</button>
      </form>
     </div>
    </div>
  );
}

export default Narudzba;

