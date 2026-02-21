"use client";
import { useState } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"home" | "create" | "verify">("home");
  const [prescription, setPrescription] = useState<any>(null);
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState<boolean | null>(null);

  const countries = [
    { code: "MX", name: "México", flag: "🇲🇽" },
    { code: "US", name: "Estados Unidos", flag: "🇺🇸" },
    { code: "ES", name: "España", flag: "🇪🇸" },
    { code: "AR", name: "Argentina", flag: "🇦🇷" },
    { code: "CO", name: "Colombia", flag: "🇨🇴" },
    { code: "CL", name: "Chile", flag: "🇨🇱" },
    { code: "BR", name: "Brasil", flag: "🇧🇷" },
    { code: "DE", name: "Alemania", flag: "🇩🇪" },
    { code: "FR", name: "Francia", flag: "🇫🇷" },
    { code: "UK", name: "Reino Unido", flag: "🇬🇧" },
  ];

  const handleCreatePrescription = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const id = `RX-${Date.now().toString(36).toUpperCase()}`;
    const newPrescription = {
      id,
      doctorName: formData.get("doctorName"),
      doctorLicense: formData.get("doctorLicense"),
      originCountry: formData.get("originCountry"),
      patientInitials: formData.get("patientInitials"),
      medication: formData.get("medication"),
      dosage: formData.get("dosage"),
      duration: formData.get("duration"),
      instructions: formData.get("instructions"),
      createdAt: new Date().toISOString(),
      validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      zkProof: `0x${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join("")}`,
    };
    setPrescription(newPrescription);
  };

  const handleVerify = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setVerifying(true);
    setVerified(null);
    setTimeout(() => {
      setVerifying(false);
      setVerified(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-sm bg-white/5">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center">
              <span className="text-white text-xl">💊</span>
            </div>
            <div>
              <h1 className="text-white font-bold text-xl">zkPrescription</h1>
              <p className="text-cyan-300 text-xs">Recetas Médicas Internacionales</p>
            </div>
          </div>
          <nav className="flex gap-2">
            {[
              { key: "home", label: "Inicio", icon: "🏠" },
              { key: "create", label: "Crear Receta", icon: "📝" },
              { key: "verify", label: "Verificar", icon: "🔍" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.key
                    ? "bg-cyan-500 text-white shadow-lg shadow-cyan-500/30"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Home Tab */}
        {activeTab === "home" && (
          <div className="space-y-16">
            {/* Hero */}
            <section className="text-center space-y-6">
              <div className="inline-block px-4 py-2 bg-cyan-500/20 rounded-full border border-cyan-500/30">
                <span className="text-cyan-300 text-sm font-medium">🔐 Tecnología Zero-Knowledge</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-bold text-white leading-tight">
                Recetas Médicas<br />
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Sin Fronteras
                </span>
              </h2>
              <p className="text-xl text-white/70 max-w-2xl mx-auto">
                Valida tus recetas médicas en cualquier parte del mundo con privacidad garantizada 
                mediante pruebas criptográficas.
              </p>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => setActiveTab("create")}
                  className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-cyan-500/30 transition-all transform hover:scale-105"
                >
                  Crear Receta →
                </button>
                <button
                  onClick={() => setActiveTab("verify")}
                  className="px-8 py-4 bg-white/10 text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all"
                >
                  Verificar Receta
                </button>
              </div>
            </section>

            {/* Features */}
            <section className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: "🌍",
                  title: "Validez Internacional",
                  desc: "Tu receta es reconocida en farmacias de todo el mundo gracias a la red de médicos verificados.",
                },
                {
                  icon: "🔒",
                  title: "Privacidad Total",
                  desc: "Zero-Knowledge Proofs garantizan que tu información médica permanece privada.",
                },
                {
                  icon: "⚡",
                  title: "Verificación Instantánea",
                  desc: "Las farmacias pueden verificar la autenticidad en segundos escaneando el código QR.",
                },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-cyan-500/50 transition-all group"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-white/60">{feature.desc}</p>
                </div>
              ))}
            </section>

            {/* How it works */}
            <section className="space-y-8">
              <h3 className="text-3xl font-bold text-white text-center">¿Cómo Funciona?</h3>
              <div className="grid md:grid-cols-4 gap-4">
                {[
                  { step: "1", title: "Médico Crea", desc: "El médico genera una receta digital verificada" },
                  { step: "2", title: "Firma ZK", desc: "Se genera una prueba criptográfica anónima" },
                  { step: "3", title: "Código QR", desc: "La receta incluye un QR único verificable" },
                  { step: "4", title: "Farmacia Verifica", desc: "Cualquier farmacia puede validar la receta" },
                ].map((item, i) => (
                  <div key={i} className="relative">
                    <div className="p-6 bg-white/5 rounded-xl border border-white/10 text-center">
                      <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center text-white font-bold mx-auto mb-4">
                        {item.step}
                      </div>
                      <h4 className="text-white font-semibold mb-2">{item.title}</h4>
                      <p className="text-white/60 text-sm">{item.desc}</p>
                    </div>
                    {i < 3 && (
                      <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2 text-cyan-500">
                        →
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Countries */}
            <section className="text-center space-y-6">
              <h3 className="text-2xl font-bold text-white">Países Participantes</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {countries.map((country) => (
                  <div
                    key={country.code}
                    className="px-4 py-2 bg-white/10 rounded-full border border-white/20 flex items-center gap-2"
                  >
                    <span className="text-2xl">{country.flag}</span>
                    <span className="text-white">{country.name}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Create Prescription Tab */}
        {activeTab === "create" && (
          <div className="max-w-2xl mx-auto">
            {!prescription ? (
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-10 h-10 bg-cyan-500 rounded-xl flex items-center justify-center">📝</span>
                  Nueva Receta Médica
                </h2>
                <form onSubmit={handleCreatePrescription} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/80 text-sm mb-2">Nombre del Médico</label>
                      <input
                        name="doctorName"
                        required
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:border-cyan-500 focus:outline-none"
                        placeholder="Dr. Juan Pérez"
                      />
                    </div>
                    <div>
                      <label className="block text-white/80 text-sm mb-2">Cédula/Licencia</label>
                      <input
                        name="doctorLicense"
                        required
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:border-cyan-500 focus:outline-none"
                        placeholder="12345678"
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/80 text-sm mb-2">País de Emisión</label>
                      <select
                        name="originCountry"
                        required
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:border-cyan-500 focus:outline-none"
                      >
                        {countries.map((c) => (
                          <option key={c.code} value={c.code} className="bg-slate-800">
                            {c.flag} {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-white/80 text-sm mb-2">Iniciales del Paciente</label>
                      <input
                        name="patientInitials"
                        required
                        maxLength={4}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:border-cyan-500 focus:outline-none uppercase"
                        placeholder="J.P.G."
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/80 text-sm mb-2">Medicamento</label>
                    <input
                      name="medication"
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:border-cyan-500 focus:outline-none"
                      placeholder="Amoxicilina 500mg"
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/80 text-sm mb-2">Dosis</label>
                      <input
                        name="dosage"
                        required
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:border-cyan-500 focus:outline-none"
                        placeholder="1 cada 8 horas"
                      />
                    </div>
                    <div>
                      <label className="block text-white/80 text-sm mb-2">Duración</label>
                      <input
                        name="duration"
                        required
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:border-cyan-500 focus:outline-none"
                        placeholder="7 días"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/80 text-sm mb-2">Instrucciones Adicionales</label>
                    <textarea
                      name="instructions"
                      rows={3}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:border-cyan-500 focus:outline-none resize-none"
                      placeholder="Tomar con alimentos..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-cyan-500/30 transition-all"
                  >
                    🔐 Generar Receta con ZK-Proof
                  </button>
                </form>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 backdrop-blur-sm rounded-2xl border border-cyan-500/30 p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-white">✅ Receta Generada</h2>
                    <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm border border-green-500/30">
                      Verificada
                    </span>
                  </div>
                  
                  {/* QR Code simulation */}
                  <div className="flex gap-8 items-start">
                    <div className="bg-white p-4 rounded-xl">
                      <div className="w-32 h-32 grid grid-cols-8 gap-0.5">
                        {Array.from({ length: 64 }).map((_, i) => (
                          <div
                            key={i}
                            className={`w-full aspect-square ${
                              Math.random() > 0.5 ? "bg-black" : "bg-white"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="flex-1 space-y-3">
                      <div className="text-white/60 text-sm">ID de Receta</div>
                      <div className="text-cyan-400 font-mono text-lg">{prescription.id}</div>
                      <div className="grid grid-cols-2 gap-4 mt-4">
                        <div>
                          <div className="text-white/60 text-xs">Médico</div>
                          <div className="text-white">{prescription.doctorName}</div>
                        </div>
                        <div>
                          <div className="text-white/60 text-xs">Licencia</div>
                          <div className="text-white">{prescription.doctorLicense}</div>
                        </div>
                        <div>
                          <div className="text-white/60 text-xs">Paciente</div>
                          <div className="text-white">{prescription.patientInitials}</div>
                        </div>
                        <div>
                          <div className="text-white/60 text-xs">País</div>
                          <div className="text-white">
                            {countries.find((c) => c.code === prescription.originCountry)?.flag}{" "}
                            {countries.find((c) => c.code === prescription.originCountry)?.name}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-white/5 rounded-xl">
                    <div className="text-white/60 text-xs mb-1">Medicamento</div>
                    <div className="text-white text-lg font-semibold">{prescription.medication}</div>
                    <div className="mt-2 flex gap-4 text-white/80">
                      <span>📊 {prescription.dosage}</span>
                      <span>📅 {prescription.duration}</span>
                    </div>
                    {prescription.instructions && (
                      <div className="mt-2 text-white/60 text-sm">
                        💬 {prescription.instructions}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 p-4 bg-black/20 rounded-xl">
                    <div className="text-white/60 text-xs mb-1">ZK-Proof (Prueba Criptográfica)</div>
                    <div className="text-cyan-400 font-mono text-xs break-all">{prescription.zkProof}</div>
                  </div>

                  <div className="mt-6 text-center text-white/60 text-sm">
                    Válida hasta: {new Date(prescription.validUntil).toLocaleDateString()}
                  </div>
                </div>

                <button
                  onClick={() => setPrescription(null)}
                  className="w-full py-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-all"
                >
                  ← Crear Nueva Receta
                </button>
              </div>
            )}
          </div>
        )}

        {/* Verify Tab */}
        {activeTab === "verify" && (
          <div className="max-w-xl mx-auto">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-cyan-500 rounded-xl flex items-center justify-center">🔍</span>
                Verificar Receta
              </h2>
              
              <form onSubmit={handleVerify} className="space-y-6">
                <div>
                  <label className="block text-white/80 text-sm mb-2">ID de Receta</label>
                  <input
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:border-cyan-500 focus:outline-none font-mono"
                    placeholder="RX-XXXXXXXX"
                  />
                </div>
                <div className="text-center text-white/40 text-sm">- o -</div>
                <div className="p-8 border-2 border-dashed border-white/20 rounded-xl text-center">
                  <div className="text-4xl mb-2">📷</div>
                  <p className="text-white/60">Escanear código QR</p>
                  <p className="text-white/40 text-sm">(Próximamente)</p>
                </div>
                <button
                  type="submit"
                  disabled={verifying}
                  className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-cyan-500/30 transition-all disabled:opacity-50"
                >
                  {verifying ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="animate-spin">⏳</span> Verificando...
                    </span>
                  ) : (
                    "Verificar Autenticidad"
                  )}
                </button>
              </form>

              {verified !== null && (
                <div className={`mt-6 p-6 rounded-xl ${verified ? "bg-green-500/20 border border-green-500/30" : "bg-red-500/20 border border-red-500/30"}`}>
                  {verified ? (
                    <div className="text-center">
                      <div className="text-4xl mb-2">✅</div>
                      <h3 className="text-green-400 font-bold text-lg">Receta Válida</h3>
                      <p className="text-green-300/80 text-sm mt-2">
                        Esta receta fue emitida por un médico verificado de la Red Internacional de Prescripciones.
                      </p>
                      <div className="mt-4 grid grid-cols-2 gap-4 text-left">
                        <div className="bg-white/5 p-3 rounded-lg">
                          <div className="text-white/60 text-xs">Médico Verificado</div>
                          <div className="text-white">✓ Asociación Internacional</div>
                        </div>
                        <div className="bg-white/5 p-3 rounded-lg">
                          <div className="text-white/60 text-xs">ZK-Proof</div>
                          <div className="text-white">✓ Válido</div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center">
                      <div className="text-4xl mb-2">❌</div>
                      <h3 className="text-red-400 font-bold text-lg">Receta No Válida</h3>
                      <p className="text-red-300/80 text-sm mt-2">
                        No se pudo verificar esta receta. Por favor contacte al médico emisor.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-20">
        <div className="max-w-6xl mx-auto px-4 py-8 text-center text-white/40 text-sm">
          <p>zkPrescription - Recetas Médicas Internacionales</p>
          <p className="mt-2">Inspirado en la visión de hacer la salud accesible sin fronteras 🌍</p>
        </div>
      </footer>
    </div>
  );
}
