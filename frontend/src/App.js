import { useState } from "react";
// 1. Importamos el CSS y los iconos
import "./App.css";
import {
  Stethoscope,
  User,
  Activity,
  FileHeart,
  BrainCircuit,
  AlertTriangle,
  CheckCircle,
  Info,
  LoaderCircle,
} from "lucide-react"; //iconos

function App() {
  //aca se llaman los valores de los datos en cada useState
  const [edad, setEdad] = useState("");
  const [diagnostico, setDiagnostico] = useState("");
  const [sintomas, setSintomas] = useState("");
  const [historial, setHistorial] = useState("");
  const [riesgo, setRiesgo] = useState("");
  const [explicacion, setExplicacion] = useState("");
  const [cargando, setCargando] = useState(false);

  const enviarDatos = async () => {
    if (!edad || !diagnostico) {
      alert("Por favor rellena al menos Edad y Diagnóstico."); //si no recibe ningun valor imprime esto
      return;
    }
    setCargando(true); //cuando apenas va a iniciar la solicitud de los datos cargando = true
    setRiesgo("");
    try {
      const response = await fetch("http://127.0.0.1:5000/analizar", {
        //hace la conexion con el backend
        method: "POST", // metodo post para enviar info al backend
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ edad, diagnostico, sintomas, historial }), // va a enviar estos datos en formato json
      });

      const data = await response.json(); //trae la infromacion en tipo json
      setRiesgo(data.riesgo);
      setExplicacion(data.explicacion);
    } catch (error) {
      setRiesgo("error");
      setExplicacion(
        "No se pudo establecer conexión con el servidor de análisis.",
      ); // si se recibe error se muestra este mensaje
    }
    setCargando(false); //cuando termina todo el proceso carga = false
  };

  // Función para obtener la clase de estilo y el icono según el riesgo
  const obtenerInfoRiesgo = () => {
    switch (riesgo) {
      case "alto":
        return { clase: "risk-alto", icono: <AlertTriangle size={32} /> };
      case "medio":
        return { clase: "risk-medio", icono: <AlertTriangle size={32} /> };
      case "bajo":
        return { clase: "risk-bajo", icono: <CheckCircle size={32} /> };
      default:
        return { clase: "", icono: null };
    }
  };

  const infoRiesgo = obtenerInfoRiesgo();

  return (
    <div className="main-wrapper">
      <div className="card-container">
        {/* Cabecera Profesional */}
        <div className="header-area">
          <h1 className="header-title">
            <Stethoscope className="header-icon" size={32} />
            Analizador de Riesgo Hospitalario
          </h1>
          <p className="header-subtitle">
            Ingrese los datos clínicos del paciente para evaluar el riesgo de
            reingreso.
          </p>
        </div>

        {/* Formulario Estilizado */}
        <div className="form-grid">
          <div className="form-group">
            <label className="label-with-icon">
              <User size={18} /> Edad
            </label>
            <div className="input-icon-wrapper">
              <User className="field-icon" size={20} />
              <input
                type="number"
                placeholder="Ej: 65"
                className="input-field"
                value={edad}
                onChange={(e) => setEdad(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="label-with-icon">
              <BrainCircuit size={18} /> Diagnóstico Principal
            </label>
            <div className="input-icon-wrapper">
              <BrainCircuit className="field-icon" size={20} />
              <input
                type="text"
                placeholder="Ej: Neumonía bacteriana"
                className="input-field"
                value={diagnostico}
                onChange={(e) => setDiagnostico(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label className="label-with-icon">
              <Activity size={18} /> Síntomas Actuales
            </label>
            <div className="input-icon-wrapper">
              <Activity className="field-icon" size={20} />
              <input
                type="text"
                placeholder="Ej: Fiebre alta, tos productiva, disnea"
                className="input-field"
                value={sintomas}
                onChange={(e) => setSintomas(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label className="label-with-icon">
              <FileHeart size={18} /> Historial y Antecedentes
            </label>
            <div className="input-icon-wrapper">
              <FileHeart className="field-icon" size={20} />
              <input
                type="text"
                placeholder="Ej: EPOC, fumador activo, diabetes tipo II"
                className="input-field"
                value={historial}
                onChange={(e) => setHistorial(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Botón de acción */}
        <button
          className="btn-submit"
          onClick={enviarDatos}
          disabled={cargando}
        >
          {cargando ? (
            <>
              {" "}
              <LoaderCircle className="spinner" size={22} /> Analizando...{" "}
            </>
          ) : (
            <>
              {" "}
              <BrainCircuit size={22} /> Analizar con IA{" "}
            </>
          )}
        </button>

        {/* Sección de Resultados Separados */}
        {riesgo && riesgo !== "error" && (
          <div className="result-section">
            <div className="result-layout">
              {/* BLOQUE 1: Nivel de Riesgo (Independiente) */}
              <div className={`risk-box ${infoRiesgo.clase}`}>
                {infoRiesgo.icono}
                <h4>Nivel de Riesgo</h4>
                <p className="risk-value">{riesgo.toUpperCase()}</p>
              </div>

              {/* BLOQUE 2: Explicación (Independiente) */}
              <div className="explanation-box">
                <div className="explanation-title">
                  <Info size={20} color="#2563eb" />
                  <span>Análisis Técnico de la IA</span>
                </div>
                <p className="explanation-text">{explicacion}</p>
              </div>
            </div>
          </div>
        )}

        {/* Bloque de Error */}
        {riesgo === "error" && (
          <div className="error-box">
            <AlertTriangle size={24} style={{ marginBottom: "10px" }} />
            <h3>Error de Conexión</h3>
            <p>{explicacion}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
