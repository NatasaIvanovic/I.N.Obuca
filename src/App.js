import { useEffect, useState, useRef } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate, Outlet, useParams } from "react-router-dom";
import { proizvodi } from "./proizvodi";
import Korpa from "./korpa";
import Narudzba from "./Narudzba";
import "./App.css";

function Layout() {
  const navigate = useNavigate();
  const [prikaziKorpu, setPrikaziKorpu] = useState(false);
  const [korpa, setKorpa] = useState(() => {
    const saved = localStorage.getItem("korpa");
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => {
  const handleStorageChange = () => {
    const novaKorpa = JSON.parse(localStorage.getItem("korpa")) || [];
    setKorpa(novaKorpa);
  };

  window.addEventListener("storage", handleStorageChange);
  return () => {
    window.removeEventListener("storage", handleStorageChange);
  };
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

  return (
    <>
      <div className="navbar">
        <div className="logo" onClick={() => navigate("/pocetna")}>
          <img src="/logo.png" alt="Logo prodavnice" style={{ width: "85px" }} />
        </div>
        <div className="zene" onClick={() => navigate("/zene")}>Žene</div>
        <div className="muskarci" onClick={() => navigate("/muskarci")}>Muškarci</div>
        <div className="djeca" onClick={() => navigate("/djeca")}>Djeca</div>
        <div className="korpa" onClick={() => setPrikaziKorpu(true)} style={{ cursor: "pointer", position: "relative" }}>
  <img src="/korpa.png" alt="Korpa" style={{ width: "70px" }} />
  {korpa.length > 0 && (
    <span className="korpa-broj">{korpa.length}</span>
  )}
</div>
      </div>

      <Outlet /> {/* Ovdje se prikazuju zene, muskarci itd. */}

      {/* Desni panel – Korpa */}
      {prikaziKorpu && (
        <div style={{
          position: "fixed",
          top: 0,
          right: 0,
          width: "400px",
          height: "100vh",
          backgroundColor: "white",
          boxShadow: "-2px 0 8px rgba(0,0,0,0.2)",
          zIndex: 2000,
          padding: "20px",
          overflowY: "auto"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2>Vaša korpa</h2>
            <button onClick={() => setPrikaziKorpu(false)} style={{
              background: "none",
              border: "none",
              fontSize: "20px",
              cursor: "pointer"
            }}>✕</button>
          </div>

          {korpa.length === 0 ? (
            <p>Korpa je prazna.</p>
          ) : (
            <>
              <div style={{ display: "flex", flexDirection: "column", gap: "15px", marginTop: "15px" }}>
                {korpa.map((p, i) => (
                  <div key={i} style={{
                    display: "flex",
                    justifyContent: "space-between",
                    borderBottom: "1px solid #ddd",
                    paddingBottom: "10px"
                  }}>
                    <img src={p.slika} alt={p.naziv} style={{ width: "60px", height: "60px", objectFit: "cover" }} />
                    <div style={{ flexGrow: 1, marginLeft: "10px" }}>
                      <p style={{ margin: 0 }}><b>{p.naziv}</b> (Broj: {p.broj})</p>
                      <p style={{ margin: 0, fontWeight: "bold" }}>{p.cijena}</p>
                    </div>
                    <button onClick={() => obrisiProizvod(i)} style={{
                      backgroundColor: "#ff4d4d",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      padding: "5px",
                      cursor: "pointer",
                      height: "30px"
                    }}>
                      Obriši
                    </button>
                  </div>
                ))}
              </div>
              <hr style={{ margin: "20px 0" }} />
              <p style={{ fontWeight: "bold" }}>Ukupno: {ukupno.toFixed(2)} KM</p>
              <button
              onClick={() => {
             setPrikaziKorpu(false);
             navigate("/narudzba"); // ← vodi na novu stranicu
            }}
              className="dugmeNaruciArt"> NARUČI </button>
            </>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="kraj">
        <p className="poruka">HVALA NA POVJERENJU!</p>
        <div className="mreze">
          <div><img src="/facebook.svg" alt="Facebook" /></div>
          <div><img src="/instagram.svg" alt="Instagram" /></div>
        </div>
      </div>
    </>
  );
}
function Pocetna() {
    const sliderRef = useRef(null);
    const animationRef = useRef(null);

  useEffect(()=> {
    startAutoSlide();
    return () => stopAutoSlide();
  }, []);
const startAutoSlide = () => {
  const step = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollLeft += 1.5;  

      if (sliderRef.current.scrollLeft >= sliderRef.current.scrollWidth / 2) {
        sliderRef.current.scrollLeft = 0;
      }
    }
    animationRef.current = requestAnimationFrame(step);
  };

  animationRef.current = requestAnimationFrame(step);
};
  const stopAutoSlide = () => {
  cancelAnimationFrame(animationRef.current);
};
  return <div className="pocetna">
    <div className="hero-sekcija"><img src="/radnja.jfif" alt="Radnja" /></div>
    <div className="brendovi">
      <h2>BRENDOVI</h2>
      <div className="slider-container" ref={sliderRef}>
      <div className="slider-track" >
      <div className="slider-item"><img src="/guess.png" alt="Guess logo" /></div>
      <div className="slider-item"><img src="/aldo.png" alt="Aldo logo" /></div>
      <div className="slider-item"><img src="/mexx.png" alt="Mexx logo" /></div>
      <div className="slider-item"><img src="/replay.png" alt="Replay logo" /></div>
      <div className="slider-item"><img src="/tamaris.png" alt="Tamaris logo" /></div>
      <div className="slider-item"><img src="/new-balance.png" alt="New balance logo" /></div>
      <div className="slider-item"><img src="/adidas.png" alt="Adidas logo" /></div>

      <div className="slider-item"><img src="/guess.png" alt="Guess logo" /></div>
      <div className="slider-item"><img src="/aldo.png" alt="Aldo logo" /></div>
      <div className="slider-item"><img src="/mexx.png" alt="Mexx logo" /></div>
      <div className="slider-item"><img src="/replay.png" alt="Replay logo" /></div>
      <div className="slider-item"><img src="/tamaris.png" alt="Tamaris logo" /></div>
      <div className="slider-item"><img src="/new-balance.png" alt="New balance logo" /></div>
      <div className="slider-item"><img src="/adidas.png" alt="Adidas logo" /></div>
      </div>
      </div>
    </div>
  </div>;
}

function ZenskaObuca() {
  const navigate = useNavigate();
const [sortOpcijeVidljive, setSortOpcijeVidljive] = useState(false);
  const [sortAsc, setSortAsc] = useState(true);

  const proizvodi = [
    { id: "guess1", naziv: "Ženska sandala", cijena: 349.0, slika: "/guess1.jpg", logo: "/guess.png" },
    { id: "guess2", naziv: "Ženska cipela", cijena: 339.0, slika: "/guess2.jpg", logo: "/guess.png" },
    { id: "guess3", naziv: "Ženska gležnjerica", cijena: 489.0, slika: "/guess3.jpg", logo: "/guess.png" },
    { id: "aldo1", naziv: "Ženska sandala", cijena: 119.0, slika: "/aldo1.jpg", logo: "/aldo.png" },
    { id: "aldo2", naziv: "Ženska cipela", cijena: 159.0, slika: "/aldo2.jpg", logo: "/aldo.png" },
    { id: "aldo3", naziv: "Ženska gležnjerica", cijena: 239.0, slika: "/aldo3.jpg", logo: "/aldo.png" },
    { id: "mexx1", naziv: "Ženska papuča", cijena: 129.0, slika: "/mexx1.jpg", logo: "/mexx.png" },
    { id: "mexx2", naziv: "Ženska patika", cijena: 179.0, slika: "/mexx2.jpg", logo: "/mexx.png" },
    { id: "mexx3", naziv: "Ženska gležnjerica", cijena: 219.0, slika: "/mexx3.jpg", logo: "/mexx.png" },
    { id: "replay1", naziv: "Ženska cipela", cijena: 199.0, slika: "/replay1.jpg", logo: "/replay.png" },
    { id: "replay2", naziv: "Ženska cipela", cijena: 149.0, slika: "/replay2.jpg", logo: "/replay.png" },
    { id: "tamaris1", naziv: "Ženska patika", cijena: 179.0, slika: "/tamaris1.jpg", logo: "/tamaris.png" },
    { id: "tamaris2", naziv: "Ženska papuča", cijena: 149.0, slika: "/tamaris2.jpg", logo: "/tamaris.png" }
  ];

  // sortiraj samo ako je sortAsc true ili false, ako je null, ostavi originalni redosled
  const sortiraniProizvodi = [...proizvodi].sort((a, b) => {
    if (sortAsc === null) return 0;
    return sortAsc ? a.cijena - b.cijena : b.cijena - a.cijena;
  });

  return (
    <div className="pocetna">
  <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
    <h2 className="naslov">Ženska obuća</h2>

    <div style={{ position: "relative", display: "inline-block" }}>
      <button
        onClick={() => setSortOpcijeVidljive(!sortOpcijeVidljive)}
        style={{ padding: "10px", cursor: "pointer" }}
      >
        Sortiraj po cijeni
      </button>

      {sortOpcijeVidljive && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            backgroundColor: "white",
            border: "1px solid #ccc",
            boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
            zIndex: 1000,
            width: "200px",
            borderRadius: "5px",
          }}
        >
          <div
            onClick={() => {
              setSortAsc(true);
              setSortOpcijeVidljive(false);
            }}
            style={{ padding: "10px", cursor: "pointer", borderBottom: "1px solid #eee" }}
          >
            Od najniže ka najvišoj
          </div>
          <div
            onClick={() => {
              setSortAsc(false);
              setSortOpcijeVidljive(false);
            }}
            style={{ padding: "10px", cursor: "pointer" }}
          >
            Od najviše ka najnižoj
          </div>
        </div>
      )}
    </div>
  </div>

  <div className="z-obuca">
    {sortiraniProizvodi.map((p) => (
      <div
        key={p.id}
        onClick={() => navigate(`/proizvod/${p.id}`)}
        style={{ cursor: "pointer" }}
      >
        <img src={p.slika} alt={p.naziv} />
        <p>{p.naziv}</p>
        <img src={p.logo} alt="Logo" style={{ width: "60px" }} />
        <p style={{ fontWeight: "bold" }}>{p.cijena.toFixed(2)} KM</p>
      </div>
    ))}
  </div>
</div>
  );
}
function MuskaObuca() {
 const navigate = useNavigate();
  const [sortOpcijeVidljiveM, setSortOpcijeVidljiveM] = useState(false);
  const [sortAscM, setSortAscM] = useState(null);

  const proizvodi = [
    { id: "aldom1", naziv: "Muška patika", cijena: 189.0, slika: "/aldom1.jpg", logo: "/aldo.png" },
    { id: "aldom2", naziv: "Muška cipela", cijena: 219.0, slika: "/aldo-m2.jpg", logo: "/aldo.png" },
    { id: "aldom3", naziv: "Aldo cipela", cijena: 239.0, slika: "/aldo-m3.jpg", logo: "/aldo.png" },
    { id: "mexxm1", naziv: "Muška patika", cijena: 139.0, slika: "/mexx-m1.jpg", logo: "/mexx.png" },
    { id: "mexxm2", naziv: "Muška cipela", cijena: 199.0, slika: "/mexx-m2.jpg", logo: "/mexx.png" },
    { id: "replaym1", naziv: "Muška papuča", cijena: 139.0, slika: "/replay-m1.jpg", logo: "/replay.png" },
    { id: "replaym2", naziv: "Muška patika", cijena: 249.0, slika: "/replay-m2.jpg", logo: "/replay.png" },
    { id: "newbalance1", naziv: "Muška patika", cijena: 229.0, slika: "/new-balance1.jpg", logo: "/new-balance.png" },
    { id: "newbalance2", naziv: "Muška patika", cijena: 219.0, slika: "/new-balance2.jpg", logo: "/new-balance.png" },
    { id: "newbalance3", naziv: "Muška patika", cijena: 239.0, slika: "/new-balance3.jpg", logo: "/new-balance.png" },
    { id: "adidas1", naziv: "Muški trekking", cijena: 315.0, slika: "/adidas1.jpg", logo: "/adidas.png" },
    { id: "adidas2", naziv: "Muška patika", cijena: 149.0, slika: "/adidas2.jpg", logo: "/adidas.png" },
    { id: "adidas3", naziv: "Muška papuča", cijena: 55.0, slika: "/adidas3.jpg", logo: "/adidas.png" },
  ];

    // Sortiranje proizvoda
  const sortiraniMuskiProizvodi = [...proizvodi].sort((a, b) => {
    if (sortAscM === null) return 0;
    return sortAscM ? a.cijena - b.cijena : b.cijena - a.cijena;
  });

  return (
    <div className="pocetna">
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <h2 className="naslov">Muška obuća</h2>

        <div style={{ position: "relative", display: "inline-block" }}>
          <button
            onClick={() => setSortOpcijeVidljiveM(!sortOpcijeVidljiveM)}
            style={{ padding: "10px", cursor: "pointer" }}
          >
            Sortiraj po cijeni
          </button>

          {sortOpcijeVidljiveM && (
            <div
              style={{
                position: "absolute",
                top: "100%",
                left: 0,
                backgroundColor: "white",
                border: "1px solid #ccc",
                boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
                zIndex: 1000,
                width: "200px",
                borderRadius: "5px",
              }}
            >
              <div
                onClick={() => {
                  setSortAscM(true);
                  setSortOpcijeVidljiveM(false);
                }}
                style={{ padding: "10px", cursor: "pointer", borderBottom: "1px solid #eee" }}
              >
                Od najniže ka najvišoj
              </div>
              <div
                onClick={() => {
                  setSortAscM(false);
                  setSortOpcijeVidljiveM(false);
                }}
                style={{ padding: "10px", cursor: "pointer" }}
              >
                Od najviše ka najnižoj
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="m-obuca">
        {sortiraniMuskiProizvodi.map((p) => (
          <div
            key={p.id}
            onClick={() => navigate(`/proizvod/${p.id}`)}
            style={{ cursor: "pointer" }}
          >
            <img src={p.slika} alt={p.naziv} />
            <p>{p.naziv}</p>
            <img src={p.logo} alt="Logo" style={{ width: "60px" }} />
            <p style={{ fontWeight: "bold" }}>{p.cijena.toFixed(2)} KM</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function DjecijaObuca() {
   const navigate = useNavigate();
  const [sortOpcijeVidljiveD, setSortOpcijeVidljiveD] = useState(false);
  const [sortAscD, setSortAscD] = useState(null);

  const proizvodi = [
    { id: "adidasd1", naziv: "Dječija patika", cijena: 129.0, slika: "/adidas-d1.jpg", logo: "/adidas.png" },
    { id: "adidasd2", naziv: "Dječija patika", cijena: 139.0, slika: "/adidas-d2.jpg", logo: "/adidas.png" },
    { id: "adidasd3", naziv: "Dječija gležnjerica", cijena: 219.0, slika: "/adidas-d3.jpg", logo: "/adidas.png" },
    { id: "adidasd4", naziv: "Dječija gležnjerica", cijena: 219.0, slika: "/adidas-d4.jpg", logo: "/adidas.png" },
    { id: "adidasd5", naziv: "Dječija papuča", cijena: 45.0, slika: "/adidas-d5.jpg", logo: "/adidas.png" },
    { id: "mexxd", naziv: "Dječija gležnjerica", cijena: 189.0, slika: "/mexx-d.jpg", logo: "/mexx.png" },
    { id: "newbalanced", naziv: "Dječija patika", cijena: 219.0, slika: "/new-balance-d1.jpg", logo: "/new-balance.png" },
    { id: "guessd", naziv: "Dječija sandala", cijena: 149.0, slika: "/guess-d2.jpg", logo: "/guess.png" },
  ];

   const sortiraniDecijiProizvodi = [...proizvodi].sort((a, b) => {
    if (sortAscD === null) return 0;
    return sortAscD ? a.cijena - b.cijena : b.cijena - a.cijena;
  });

  return (
    <div className="pocetna">
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <h2 className="naslov">Dečija obuća</h2>

        <div style={{ position: "relative", display: "inline-block" }}>
          <button
            onClick={() => setSortOpcijeVidljiveD(!sortOpcijeVidljiveD)}
            style={{ padding: "10px", cursor: "pointer" }}
          >
            Sortiraj po cijeni
          </button>

          {sortOpcijeVidljiveD && (
            <div
              style={{
                position: "absolute",
                top: "100%",
                left: 0,
                backgroundColor: "white",
                border: "1px solid #ccc",
                boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
                zIndex: 1000,
                width: "200px",
                borderRadius: "5px",
              }}
            >
              <div
                onClick={() => {
                  setSortAscD(true);
                  setSortOpcijeVidljiveD(false);
                }}
                style={{ padding: "10px", cursor: "pointer", borderBottom: "1px solid #eee" }}
              >
                Od najniže ka najvišoj
              </div>
              <div
                onClick={() => {
                  setSortAscD(false);
                  setSortOpcijeVidljiveD(false);
                }}
                style={{ padding: "10px", cursor: "pointer" }}
              >
                Od najviše ka najnižoj
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="d-obuca">
        {sortiraniDecijiProizvodi.map((p) => (
          <div
            key={p.id}
            onClick={() => navigate(`/proizvod/${p.id}`)}
            style={{ cursor: "pointer" }}
          >
            <img src={p.slika} alt={p.naziv} />
            <p>{p.naziv}</p>
            <img src={p.logo} alt="Logo" style={{ width: "60px" }} />
            <p style={{ fontWeight: "bold" }}>{p.cijena.toFixed(2)} KM</p>
          </div>
        ))}
      </div>
    </div>
  );
}
function DetaljiProizvoda() {
  const [izabraniBroj, setIzabraniBroj] = useState(null);
  const { id } = useParams();
  const proizvod = proizvodi[id];

  if (!proizvod) return <p style={{ padding: "100px" }}>Proizvod nije pronađen</p>;

  return (
    <div className="pocetna" style={{ flexDirection:"row" }}>
      <div className="pocetnaProizvodi">
        <img src={proizvod.slika} alt={proizvod.naziv} />
        <img src={proizvod.logo} alt={proizvod.brend} style={{ width:"25%", height:"20%", marginTop:"10px" }} />
        </div>
      <div className="pocetnaDetalji">
        <h2 style={{paddingBottom:"20px", borderBottom:"solid 1px rgb(194, 190, 190)" }}>{proizvod.naziv}</h2>
      <p style={{fontSize:"20px"}}>Cijena: {proizvod.cijena}</p>
      <h3>OPIS:</h3>
      <p style={{paddingBottom:"30px", borderBottom:"solid 1px rgb(194, 190, 190)" }}>{proizvod.opis}</p>

      <div className="brojevi">
        <p>Dostupni brojevi:</p>
      <div>
        {proizvod.brojevi.map(broj => (
  <button
    key={broj}
    onClick={() => setIzabraniBroj(broj)}
    className={izabraniBroj === broj ? "broj-dugme aktivno" : "broj-dugme"}
  >
    {broj}
  </button>
))}
      </div>
      </div>

     <button className="dugmeNaruci"
  onClick={() => {
    if (!izabraniBroj) {
      alert("Molimo izaberite broj.");
      return;
    }

    const noviProizvod = {
      ...proizvod,
      broj: izabraniBroj
    };

    const postojecaKorpa = JSON.parse(localStorage.getItem("korpa")) || [];
    const novaKorpa = [...postojecaKorpa, noviProizvod];
    localStorage.setItem("korpa", JSON.stringify(novaKorpa));
    window.dispatchEvent(new Event("storage"));

    setIzabraniBroj(null);
  }}
>
  DODAJ U KORPU
</button>
      </div>
    </div>
  );
}

// Intro animacija
function IntroScreen() {
  const [showTitle, setShowTitle] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const titleTimeout = setTimeout(() => {
      setShowTitle(true);
    }, 2000);

    const navigateTimeout = setTimeout(() => {
      navigate("/pocetna");
    }, 4500);

    return () => {
      clearTimeout(titleTimeout);
      clearTimeout(navigateTimeout);
    };
  }, [navigate]);

  return (
    <div className="intro-container">
      <img src="/logo-animacija.png" alt="Logo animacija" className="logo-animacija" />
      <img
        src="/logo-naslov.png"
        alt="Logo naslov"
        className={`logo-naslov ${showTitle ? "visible" : ""}`}
      />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
  <Route path="/" element={<IntroScreen />} />
  <Route element={<Layout />}>
    <Route path="/pocetna" element={<Pocetna />} />
    <Route path="/zene" element={<ZenskaObuca />} />
    <Route path="/muskarci" element={<MuskaObuca />} />
    <Route path="/djeca" element={<DjecijaObuca />} />
    <Route path="/proizvod/:id" element={<DetaljiProizvoda />} />
    <Route path="/korpa" element={<Korpa />} />
    <Route path="/narudzba" element={<Narudzba />} />
  </Route>
      </Routes>
    </Router>
  );
}

export default App;
