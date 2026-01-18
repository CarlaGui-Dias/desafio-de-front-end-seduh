import { useState } from 'react'
import './App.css'

function App() {
  const [previsao, setPrevisao] = useState<any>(null);
  const [cidadeSel, setCidadeSel] = useState<string>("");
  const API_KEY = "50aa504cf8d194881d7d01cf98fc6533"; 

  const cidades = [
    { nome: "Dallol", id: "Dallol" },
    { nome: "Fairbanks", id: "Fairbanks" },
    { nome: "London", id: "London" },
    { nome: "Recife", id: "Recife" },
    { nome: "Vancouver", id: "Vancouver" },
    { nome: "Yakutsk", id: "Yakutsk" },
  ];

  async function buscarPrevisao(cidade: string) {
    setCidadeSel(cidade);
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${cidade}&appid=${API_KEY}&units=metric&lang=pt_br`;
    
    try {
      const resposta = await fetch(url);
      const dados = await resposta.json();
      
      // Filtro para os horários de referência do desafio
      const horariosAlvo = ["03:00:00", "09:00:00", "15:00:00", "21:00:00"];
      const filtrados = dados.list.filter((item: any) => 
        horariosAlvo.some(h => item.dt_txt.includes(h))
      ).slice(0, 4);

      setPrevisao({
        atual: dados.list[0],
        detalhes: filtrados,
        nome: dados.city.name
      });
    } catch (erro) { console.error(erro); }
  }

  const getBgColor = () => {
    if (cidadeSel === "Vancouver") return "#f5f5f5";
    if (cidadeSel === "London" || cidadeSel === "Recife") return "#4facfe"; // Azul Madri
    return "#111"; 
  };

  return (
    <div className="app-wrapper" style={{ backgroundColor: getBgColor() }}>
      <main className="main-content">
        {previsao ? (
          <div className="weather-display">
            <h1 className="city-title">{previsao.nome}</h1>
            <p className="weather-desc">{previsao.atual.weather[0].description}</p>
            <div className="main-temp">{Math.round(previsao.atual.main.temp)}°</div>
            
            <div className="forecast-grid">
              {previsao.detalhes.map((h: any, i: number) => (
                <div key={i} className="forecast-item">
                  <p>{["Dawn", "Morning", "Afternoon", "Night"][i]}</p>
                  <img src={`https://openweathermap.org/img/wn/${h.weather[0].icon}.png`} alt="icon" />
                  <span>{Math.round(h.main.temp)}°</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="welcome">
            <h1>Weather</h1>
            <p>Select a city</p>
          </div>
        )}

        <nav className="city-nav">
          {cidades.map((c) => (
            <button 
              key={c.id} 
              className="nav-btn" 
              onClick={() => buscarPrevisao(c.id)}
              style={{ color: getBgColor() === "#f5f5f5" ? "#333" : "#fff" }}
            >
              {c.nome}
            </button>
          ))}
        </nav>
      </main>
    </div>
  )
}

export default App