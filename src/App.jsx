import { useMemo, useState } from "react";
import arbolVocacional from "./data/arbolVocacional";

function App() {
  const [pantalla, setPantalla] = useState("inicio");
  const [nodoActual, setNodoActual] = useState(arbolVocacional);
  const [historial, setHistorial] = useState([]);

  const totalPreguntas = 5;

  const progreso = useMemo(() => {
    if (pantalla === "resultado") return 100;
    return Math.round((historial.length / totalPreguntas) * 100);
  }, [pantalla, historial.length]);

  const comenzarTest = () => {
    window.speechSynthesis?.cancel();
    setPantalla("test");
    setNodoActual(arbolVocacional);
    setHistorial([]);
  };

  const responder = (respuesta) => {
    const siguienteNodo = respuesta === "si" ? nodoActual.si : nodoActual.no;

    if (!siguienteNodo) {
      alert("Esta ruta del test aún no está configurada.");
      return;
    }

    const nuevoHistorial = [
      ...historial,
      {
        categoria: nodoActual.categoria || "Pregunta vocacional",
        pregunta: nodoActual.pregunta,
        respuesta: respuesta === "si" ? "Sí" : "No",
      },
    ];

    setHistorial(nuevoHistorial);
    setNodoActual(siguienteNodo);

    if (siguienteNodo.carrera) {
      setPantalla("resultado");
    }
  };

  const leerPregunta = () => {
    if (!("speechSynthesis" in window)) {
      alert("Tu navegador no permite lectura por voz.");
      return;
    }

    window.speechSynthesis.cancel();
    const lectura = new SpeechSynthesisUtterance(nodoActual.pregunta);
    lectura.lang = "es-PE";
    lectura.rate = 0.9;
    window.speechSynthesis.speak(lectura);
  };

  const reiniciar = () => {
    window.speechSynthesis?.cancel();
    setPantalla("inicio");
    setNodoActual(arbolVocacional);
    setHistorial([]);
  };

  if (pantalla === "inicio") {
    return (
      <main className="min-h-dvh overflow-y-auto bg-gradient-to-br from-sky-100 via-cyan-50 to-blue-100 flex items-center justify-center p-5">
        <section className="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl border border-sky-100 overflow-hidden">
          <div className="bg-gradient-to-r from-sky-500 to-blue-600 px-8 py-10 text-white">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-3xl bg-white/20 flex items-center justify-center text-4xl shadow-lg">
                🎓
              </div>

              <div>
                <p className="text-sm font-bold text-sky-100">
                  Orientación vocacional
                </p>
                <h1 className="text-4xl font-black">Vocatio</h1>
              </div>
            </div>

            <p className="mt-6 text-sky-50 text-lg leading-8">
              Descubre una carrera recomendada según tus intereses, habilidades
              y forma de pensar.
            </p>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl bg-sky-50 p-5 border border-sky-100">
                <p className="text-3xl font-black text-blue-600">5</p>
                <p className="text-slate-600 font-bold mt-1">
                  preguntas por ruta
                </p>
              </div>

              <div className="rounded-3xl bg-blue-50 p-5 border border-blue-100">
                <p className="text-3xl font-black text-blue-600">IA</p>
                <p className="text-slate-600 font-bold mt-1">simbólica</p>
              </div>
            </div>

            <div className="mt-5 rounded-3xl bg-slate-50 border border-slate-100 p-5">
              <p className="text-slate-600 leading-7 font-medium">
                El sistema usa preguntas de Sí/No para recorrer un árbol de
                decisión y mostrar una carrera final con afinidad, descripción
                y campo laboral.
              </p>
            </div>

            <button
              onClick={comenzarTest}
              className="mt-7 w-full rounded-3xl bg-gradient-to-r from-sky-500 to-blue-600 py-5 text-xl font-black text-white shadow-xl transition active:scale-[0.98]"
            >
              Comenzar test
            </button>
          </div>
        </section>
      </main>
    );
  }

  if (pantalla === "test") {
    return (
      <main className="min-h-dvh overflow-y-auto bg-gradient-to-br from-sky-100 via-cyan-50 to-blue-100 p-5">
        <section className="w-full max-w-xl mx-auto py-6">
          <div className="mb-5 rounded-[2rem] bg-white shadow-lg border border-sky-100 p-5">
            <div className="flex justify-between items-center mb-3">
              <div>
                <p className="text-sm font-bold text-slate-500">
                  Avance del test
                </p>
                <h2 className="text-2xl font-black text-slate-800">
                  Pregunta {historial.length + 1} de {totalPreguntas}
                </h2>
              </div>

              <p className="text-3xl font-black text-blue-600">{progreso}%</p>
            </div>

            <div className="h-4 bg-sky-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-sky-500 to-blue-600 transition-all duration-500"
                style={{ width: `${progreso}%` }}
              ></div>
            </div>
          </div>

          <div className="rounded-[2.5rem] bg-white shadow-2xl border border-sky-100 p-8">
            <div className="flex justify-between items-center gap-3">
              <span className="px-5 py-2 rounded-full bg-sky-100 text-blue-700 font-black text-sm">
                {nodoActual.categoria}
              </span>

              <button
                onClick={leerPregunta}
                className="px-4 py-2 rounded-full bg-slate-100 text-slate-600 font-black text-sm"
              >
                Escuchar
              </button>
            </div>

            <h1 className="mt-8 text-4xl font-black leading-tight text-slate-800">
              {nodoActual.pregunta}
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-500">
              Responde con sinceridad. Cada respuesta te llevará a una ruta
              distinta dentro del test vocacional.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-5">
              <button
                onClick={() => responder("si")}
                className="rounded-3xl bg-emerald-500 py-6 text-3xl font-black text-white shadow-xl active:scale-[0.98]"
              >
                Sí
              </button>

              <button
                onClick={() => responder("no")}
                className="rounded-3xl bg-blue-500 py-6 text-3xl font-black text-white shadow-xl active:scale-[0.98]"
              >
                No
              </button>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-dvh overflow-y-auto bg-gradient-to-br from-sky-100 via-cyan-50 to-blue-100 p-5">
      <section className="mx-auto max-w-2xl py-6">
        <div className="rounded-[2.5rem] bg-white shadow-2xl border border-sky-100 overflow-hidden">
          <div className="bg-gradient-to-r from-sky-500 to-blue-600 px-8 py-10 text-white text-center">
            <div className="text-7xl">{nodoActual.icono}</div>

            <p className="mt-5 text-sm font-black uppercase tracking-widest text-sky-100">
              Test completado · 5 preguntas respondidas
            </p>

            <p className="mt-2 text-sky-50 font-semibold">
              Según tus respuestas, la carrera más relacionada con tu perfil es:
            </p>

            <h1 className="mt-4 text-4xl font-black">
              {nodoActual.carrera}
            </h1>

            <div className="mx-auto mt-7 max-w-xs rounded-3xl bg-white/20 p-5">
              <p className="font-bold text-sky-50">Afinidad estimada</p>
              <p className="text-6xl font-black">{nodoActual.afinidad}%</p>
            </div>
          </div>

          <div className="p-8">
            <div className="rounded-3xl bg-slate-50 border border-slate-100 p-6">
              <h2 className="text-2xl font-black text-slate-800">
                Breve descripción de la carrera
              </h2>
              <p className="mt-3 text-lg leading-8 text-slate-600">
                {nodoActual.descripcion}
              </p>
            </div>

            <div className="mt-6 rounded-3xl bg-sky-50 border border-sky-100 p-6">
              <h2 className="text-2xl font-black text-slate-800">
                Campo laboral
              </h2>
              <p className="mt-3 text-lg leading-8 text-slate-600">
                {nodoActual.campo}
              </p>
            </div>

            <div className="mt-8">
              <h2 className="text-3xl font-black text-slate-800">
                Camino de decisiones
              </h2>

              <div className="mt-5 space-y-4">
                {historial.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-3xl bg-white border border-slate-200 p-5 shadow-sm"
                  >
                    <p className="text-sm font-black text-blue-600">
                      {item.categoria}
                    </p>
                    <p className="mt-2 text-slate-700 font-bold leading-7">
                      {index + 1}. {item.pregunta}
                    </p>
                    <p className="mt-3 font-black text-slate-900">
                      Respuesta: {item.respuesta}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={reiniciar}
              className="mt-8 w-full rounded-3xl bg-gradient-to-r from-sky-500 to-blue-600 py-5 text-xl font-black text-white shadow-xl active:scale-[0.98]"
            >
              Realizar otro test
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;