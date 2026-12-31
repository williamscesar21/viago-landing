import { useEffect, useState } from 'react'
import QRCode from 'qrcode'

const URL_APP_WEB = 'https://viago-app.onrender.com'
const URL_APP_STORE = 'https://apps.apple.com/app/id6850213251'
const URL_PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.viagove.app'
const URL_WHATSAPP =
  'https://wa.me/584220579731?text=Hola%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n%20sobre%20ViaGO'

type CiudadNodo = {
  id: string
  nombre: string
  estado: string
  x: number
  y: number
  corredor: string
  tiempo: string
}

const CIUDADES_VE: CiudadNodo[] = [
  {
    id: 'ciudad-bolivar',
    nombre: 'Ciudad Bolívar',
    estado: 'Bolívar',
    x: 418,
    y: 236,
    corredor: 'Ciudad Bolívar ↔ Caracas / Puerto Ordaz / Anzoátegui',
    tiempo: 'Salidas diarias con choferes verificados',
  },
  {
    id: 'puerto-ordaz',
    nombre: 'Puerto Ordaz',
    estado: 'Bolívar',
    x: 472,
    y: 214,
    corredor: 'Puerto Ordaz ↔ Ciudad Bolívar / Caracas / Lechería',
    tiempo: 'Conexiones directas de pasajeros y encomiendas',
  },
  {
    id: 'anzoategui',
    nombre: 'Anzoátegui',
    estado: 'Oriente',
    x: 382,
    y: 158,
    corredor: 'Barcelona · Puerto La Cruz ↔ Caracas / Bolívar',
    tiempo: 'Corredor oriental activo todo el año',
  },
  {
    id: 'caracas',
    nombre: 'Caracas',
    estado: 'Distrito Capital',
    x: 292,
    y: 112,
    corredor: 'Caracas ↔ Oriente, Llanos y Centro-Occidente',
    tiempo: 'Hub principal con mayor oferta de salidas',
  },
  {
    id: 'barquisimeto',
    nombre: 'Barquisimeto',
    estado: 'Lara',
    x: 174,
    y: 132,
    corredor: 'Barquisimeto ↔ Acarigua / Valencia / Caracas',
    tiempo: 'Viajes diarios y encomiendas el mismo día',
  },
  {
    id: 'acarigua',
    nombre: 'Acarigua',
    estado: 'Portuguesa',
    x: 192,
    y: 172,
    corredor: 'Acarigua · Araure ↔ Caracas / Barquisimeto / Barinas',
    tiempo: 'Corredor fundador de ViaGO en Venezuela',
  },
]

const ARCOS_VE: [string, string][] = [
  ['ciudad-bolivar', 'puerto-ordaz'],
  ['ciudad-bolivar', 'anzoategui'],
  ['puerto-ordaz', 'anzoategui'],
  ['anzoategui', 'caracas'],
  ['caracas', 'barquisimeto'],
  ['caracas', 'acarigua'],
  ['barquisimeto', 'acarigua'],
]

const CIUDADES_MARQUEE = [
  'CIUDAD BOLÍVAR',
  'PUERTO ORDAZ',
  'ANZOÁTEGUI',
  'CARACAS',
  'BARQUISIMETO',
  'ACARIGUA',
  'VALENCIA',
  'MARACAIBO',
  'TODA VENEZUELA',
]

const FAQS = [
  {
    q: '¿Cómo funciona el bono de $5 de Cashback para nuevos pasajeros?',
    a: 'Al registrarte en ViaGO y completar y calificar tu primer viaje interurbano, acreditamos automáticamente $5 en tu Billetera ViaGO para usarlos en tus próximos viajes o encomiendas.',
  },
  {
    q: '¿Qué pasa si no hay un viaje publicado a la hora que necesito?',
    a: 'Puedes publicar tu solicitud de ruta con fecha, horario, acompañantes y mascotas. ViaGO avisa automáticamente a los choferes verificados más cercanos para que te envíen sus ofertas.',
  },
  {
    q: '¿Cómo se asegura un Viaje Asistido o una Encomienda?',
    a: 'Cada Viaje Asistido y cada Encomienda genera un código PIN secreto de 4 dígitos. El chofer solo puede cerrar la entrega cuando la persona que recibe en destino entrega ese PIN, además del seguimiento GPS en vivo.',
  },
  {
    q: '¿Puedo viajar con mi mascota o enviarla sola?',
    a: 'Sí. Tu mascota también dice ¡GO! Puedes activar Pet Friendly al reservar y registrar su peso (Pequeña <8 kg, Mediana 8–18 kg o Grande >18 kg), o enviarla sola con choferes Pet Friendly verificados.',
  },
  {
    q: '¿Cómo funciona la política de cancelación y pagos a tasa BCV?',
    a: 'Todos los montos en bolívares se calculan a tasa oficial BCV y puedes pagar con Pago Móvil o efectivo al chofer. Si cancelas con al menos 24 horas de anticipación recibes el 100 % de reembolso en tu billetera.',
  },
  {
    q: '¿Qué beneficios tienen los Choferes Fundadores?',
    a: 'Tus primeros 3 viajes van con 0 % de comisión: te quedas con el 100 % de tus puestos y encomiendas. Además puedes activar «Acepta mascotas» y «Lleva WiFi» para destacar ante los pasajeros.',
  },
]

function StoreBadges({ compact = false }: { compact?: boolean }) {
  return (
    <div className="vg-store-row" style={compact ? { marginTop: 0 } : undefined}>
      <a href={URL_APP_STORE} target="_blank" rel="noreferrer" className="vg-store-btn">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.09-.52 2.72-1.3z" />
        </svg>
        <span>
          <span className="vg-store-sub">Descárgala en</span>
          <span className="vg-store-name">App Store</span>
        </span>
      </a>
      <a href={URL_PLAY_STORE} target="_blank" rel="noreferrer" className="vg-store-btn">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M3.609 1.814 13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893 2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198 2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658 16.8 8.99l-2.302 2.302-8.634-8.634z" />
        </svg>
        <span>
          <span className="vg-store-sub">Disponible en</span>
          <span className="vg-store-name">Google Play</span>
        </span>
      </a>
    </div>
  )
}

function CheckIcon({ dark = false }: { dark?: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke={dark ? '#06211B' : '#4CE0B3'}
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0, marginTop: 2 }}
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export function App() {
  const [puestosElegidos, setPuestosElegidos] = useState<string[]>(['copiloto', 'tras-der'])
  const [ciudadActiva, setCiudadActiva] = useState<string>('ciudad-bolivar')
  const [modoPasos, setModoPasos] = useState<'pasajero' | 'chofer'>('pasajero')
  const [faqAbierta, setFaqAbierta] = useState<number>(0)
  const [qrDataUrl, setQrDataUrl] = useState<string>('')

  useEffect(() => {
    void QRCode.toDataURL(URL_APP_WEB, {
      width: 240,
      margin: 1,
      color: { dark: '#071411', light: '#FFFFFF' },
    }).then(setQrDataUrl)
  }, [])

  function alternarPuesto(id: string) {
    setPuestosElegidos((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((x) => x !== id) : prev) : [...prev, id],
    )
  }

  const ciudadSeleccionada = CIUDADES_VE.find((c) => c.id === ciudadActiva) ?? CIUDADES_VE[0]

  const pasos =
    modoPasos === 'pasajero'
      ? [
          {
            num: '01',
            titulo: 'Elige tu ruta y acompañantes',
            desc: 'Selecciona ciudad de origen, destino, fecha y si viajas con adultos, niños o tu mascota.',
          },
          {
            num: '02',
            titulo: 'Escoge chofer y puesto',
            desc: 'Compara choferes verificados con foto real de su vehículo, aire, WiFi y opción Pet Friendly.',
          },
          {
            num: '03',
            titulo: 'Paga a tasa BCV y viaja con QR',
            desc: 'Pago Móvil instantáneo o efectivo al chofer, boleto QR, mapa GPS en vivo y entrega con PIN.',
          },
        ]
      : [
          {
            num: '01',
            titulo: 'Regístrate y valida tu vehículo',
            desc: 'Activa tu cuenta unificada con cédula, licencia de 3ra, foto real del carro y preferencias de WiFi o mascotas.',
          },
          {
            num: '02',
            titulo: 'Publica salidas o responde ofertas',
            desc: 'Marca en el mapa del carro tus puestos disponibles y recibe alertas de pasajeros y encomiendas en tu ruta.',
          },
          {
            num: '03',
            titulo: 'Cobra directo con 0 % al arrancar',
            desc: 'Tus primeros 3 viajes van 100 % libres de comisión. Cierra entregas con PIN y controla tu Wallet.',
          },
        ]

  return (
    <div className="vg-shell">
      <div className="vg-grid-bg" aria-hidden="true" />

      {/* 1. NAVBAR FLOTANTE */}
      <header className="vg-nav-wrap">
        <div className="vg-container vg-nav">
          <a href="#inicio" className="vg-brand" aria-label="ViaGO Inicio">
            <img src="/img/logo-w.png" alt="ViaGO" />
          </a>

          <nav className="vg-nav-links" aria-label="Navegación principal">
            <a href="#servicios">Servicios</a>
            <a href="#cobertura">Cobertura</a>
            <a href="#como-funciona">Cómo funciona</a>
            <a href="#choferes">Choferes</a>
            <a href="#vigo">Conoce a Vigo</a>
            <a href="#preguntas">Preguntas</a>
          </nav>

          <div className="vg-nav-actions">
            <a href={URL_APP_WEB} target="_blank" rel="noreferrer" className="vg-btn vg-btn-outline vg-btn-sm">
              Abrir Web App
            </a>
            <a href="#descargar" className="vg-btn vg-btn-primary vg-btn-sm">
              Descargar App
            </a>
          </div>
        </div>
      </header>

      <main id="inicio">
        {/* 2. HERO DISRUPTIVO */}
        <section className="vg-hero">
          <div className="vg-container vg-hero-grid">
            <div>
              <div className="vg-eyebrow">
                <span className="vg-dot-live" />
                <span>Movilidad interurbana · Venezuela</span>
              </div>

              <h1 className="vg-hero-title">
                VIAJA.
                <br />
                ENVÍA.
                <br />
                <span className="is-accent">¡GO!</span>
              </h1>

              <p className="vg-hero-slogan">Rapidez y confianza para ti y tus envíos</p>

              <p className="vg-hero-copy">
                Viajes interurbanos, carro completo, viaje asistido con PIN, encomiendas por subasta y traslado Pet
                Friendly en los 335 municipios de Venezuela. Pasajero y chofer en una sola app.
              </p>

              <div className="vg-hero-ctas">
                <a href="#descargar" className="vg-btn vg-btn-primary">
                  Descargar la App →
                </a>
                <a href="#choferes" className="vg-btn vg-btn-outline">
                  Soy Chofer · 0 % comisión
                </a>
              </div>

              <StoreBadges />

              <div className="vg-trust-strip">
                <span className="vg-trust-pill">
                  <CheckIcon />
                  100 % Verificados
                </span>
                <span className="vg-trust-pill">
                  <CheckIcon />
                  $5 Cashback 1er viaje
                </span>
                <span className="vg-trust-pill">
                  <CheckIcon />
                  Tasa oficial BCV
                </span>
              </div>
            </div>

            {/* Escenario derecho con portal luminoso + Vigo oficial del Brochure + captura real de la app */}
            <div className="vg-hero-stage">
              <div className="vg-portal" aria-hidden="true" />

              <div className="vg-tel-pill vg-tel-1">
                <span className="vg-tel-ico">$</span>
                <span>$5 Cashback</span>
              </div>

              <div className="vg-tel-pill vg-tel-2">
                <span className="vg-tel-ico">✓</span>
                <span>100 % Verificados</span>
              </div>

              <div className="vg-tel-pill vg-tel-3">
                <span className="vg-tel-ico">PIN</span>
                <span>Entrega segura con PIN</span>
              </div>

              <div className="vg-hero-phone">
                <img src="/img/app-inicio.png" alt="Pantalla principal de la app ViaGO" />
              </div>

              <img
                src="/img/vigo-viaje.png"
                alt="Vigo, mascota oficial de ViaGO en pose de viaje con su maleta"
                className="vg-hero-vigo"
              />
            </div>
          </div>
        </section>

        {/* 3. CINTA CINÉTICA DIAGONAL */}
        <div className="vg-marquee-band" aria-hidden="true">
          <div className="vg-marquee-track">
            {[...CIUDADES_MARQUEE, ...CIUDADES_MARQUEE].map((ciudad, i) => (
              <span key={`${ciudad}-${i}`} className="vg-marquee-item">
                {ciudad}
                <span className="vg-marquee-dot" />
              </span>
            ))}
          </div>
        </div>

        {/* 4. BENTO DISRUPTIVO DE SERVICIOS */}
        <section id="servicios" className="vg-section">
          <div className="vg-container">
            <div className="vg-sec-head">
              <h2 className="vg-sec-title">
                Todo lo que mueves, <span>en una sola app</span>
              </h2>
              <p className="vg-sec-sub">
                Diseñada para la realidad de viajar y enviar en Venezuela: transparencia total, pagos en bolívares a
                tasa BCV y respaldo en cada kilómetro.
              </p>
            </div>

            <div className="vg-bento-4">
              {/* Card 1: Viajes y Carro Completo con selector interactivo */}
              <article className="vg-bcard">
                <div>
                  <div className="vg-bcard-icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 17h14M6 12l2-5h8l2 5M5 12h14v5H5z" />
                      <circle cx="7.5" cy="17" r="1.5" />
                      <circle cx="16.5" cy="17" r="1.5" />
                    </svg>
                  </div>
                  <h3>Viajes y Carro Completo</h3>
                  <p>
                    Escoge tu puesto exacto en el mapa del vehículo, agrega acompañantes (adultos o niños) o alquila el
                    carro completo para viajar en privado.
                  </p>
                </div>

                <div className="vg-bcard-visual">
                  <div className="vg-car-mini">
                    <div className="vg-car-windshield" />
                    <div className="vg-seat-grid">
                      <button type="button" className="vg-seat-btn is-driver" disabled>
                        Chofer
                      </button>
                      {(
                        [
                          ['copiloto', 'Copiloto'],
                          ['tras-izq', 'Atrás Izq'],
                          ['tras-der', 'Atrás Der'],
                        ] as const
                      ).map(([id, lbl]) => (
                        <button
                          key={id}
                          type="button"
                          className={`vg-seat-btn ${puestosElegidos.includes(id) ? 'is-picked' : ''}`}
                          onClick={() => alternarPuesto(id)}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="vg-seat-hint">
                    {puestosElegidos.length} {puestosElegidos.length === 1 ? 'puesto elegido' : 'puestos elegidos'} · Toca para probar
                  </div>
                </div>
              </article>

              {/* Card 2: Viaje Asistido con PIN */}
              <article className="vg-bcard">
                <div>
                  <div className="vg-bcard-icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </div>
                  <h3>Viaje Asistido con PIN</h3>
                  <p>
                    Envía a familiares mayores o menores con seguimiento GPS en tiempo real. El recorrido solo se cierra
                    con el PIN secreto de 4 dígitos de quien recibe en destino.
                  </p>
                </div>

                <div className="vg-bcard-visual">
                  <div className="vg-pin-box">
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#4CE0B3', letterSpacing: '0.08em' }}>
                      ENTREGA VERIFICADA
                    </div>
                    <div className="vg-pin-digits" aria-label="PIN de 4 dígitos">
                      <span>4</span>
                      <span>8</span>
                      <span>2</span>
                      <span>9</span>
                    </div>
                    <div className="vg-pin-sub">GPS en vivo + contacto SOS</div>
                  </div>
                </div>
              </article>

              {/* Card 3: Encomiendas por Subasta */}
              <article className="vg-bcard">
                <div>
                  <div className="vg-bcard-icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                      <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
                    </svg>
                  </div>
                  <h3>Encomiendas por Subasta</h3>
                  <p>
                    Sube la foto de tu paquete cerrado, declara su valor y recibe cotizaciones directas de choferes
                    verificados en chat protegido. Entrega el mismo día con PIN.
                  </p>
                </div>

                <div className="vg-bcard-visual">
                  <img src="/img/caja-3d.png" alt="Paquete de encomienda ViaGO" className="vg-caja-img" />
                  <span className="vg-mini-tag">Ofertas en tiempo real</span>
                </div>
              </article>

              {/* Card 4: Pet Friendly con Vigo Oficial */}
              <article className="vg-bcard">
                <div>
                  <div className="vg-bcard-icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="4" r="2" />
                      <circle cx="18" cy="8" r="2" />
                      <circle cx="20" cy="16" r="2" />
                      <path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" />
                    </svg>
                  </div>
                  <h3>Pet Friendly · Tu mascota también dice ¡GO!</h3>
                  <p>
                    Aquí tu mascota no se queda en casa. Viaja siempre contigo o en traslado asistido con choferes Pet
                    Friendly y categorías claras por peso.
                  </p>
                  <div className="vg-weight-pills">
                    <span className="vg-weight-pill">Pequeña · &lt;8 kg</span>
                    <span className="vg-weight-pill">Mediana · 8–18 kg</span>
                    <span className="vg-weight-pill">Grande · &gt;18 kg</span>
                  </div>
                </div>

                <div className="vg-bcard-visual">
                  <img
                    src="/img/vigo-frontal.png"
                    alt="Vigo oficial de ViaGO en vista frontal con su chaqueta bomber aguamarina"
                    className="vg-vigo-bento"
                  />
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 5. COBERTURA NACIONAL · MAPA DE VENEZUELA */}
        <section id="cobertura" className="vg-section">
          <div className="vg-container">
            <div className="vg-map-card">
              <div>
                <div className="vg-eyebrow" style={{ marginBottom: 14 }}>
                  <span>Cobertura total · 335 municipios</span>
                </div>
                <h2 className="vg-sec-title" style={{ textAlign: 'left', fontSize: 'clamp(26px, 3.2vw, 38px)' }}>
                  Todas las ciudades y municipios de <span>Venezuela</span>
                </h2>
                <p className="vg-sec-sub" style={{ textAlign: 'left', marginTop: 12 }}>
                  ¿No encuentras salida a tu hora? Publica tu solicitud de viaje en segundos y los choferes verificados
                  más cercanos a tu ciudad reciben el aviso para ofertarte al instante.
                </p>

                <div className="vg-city-chips" role="tablist" aria-label="Ciudades principales">
                  {CIUDADES_VE.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      role="tab"
                      aria-selected={ciudadActiva === c.id}
                      className={`vg-city-chip ${ciudadActiva === c.id ? 'is-active' : ''}`}
                      onClick={() => setCiudadActiva(c.id)}
                    >
                      {c.nombre}
                    </button>
                  ))}
                </div>

                <div className="vg-route-info">
                  <strong>{ciudadSeleccionada.nombre}</strong> ({ciudadSeleccionada.estado}) ·{' '}
                  {ciudadSeleccionada.corredor}
                  <div style={{ marginTop: 4, fontSize: 12.5, color: '#9EBCB4' }}>{ciudadSeleccionada.tiempo}</div>
                </div>
              </div>

              {/* Mapa estilizado de Venezuela con arcos aguamarina interactivos */}
              <div className="vg-ve-svg-wrap">
                <svg viewBox="0 0 600 410" className="vg-ve-svg" role="img" aria-label="Mapa de cobertura nacional de ViaGO en Venezuela">
                  <defs>
                    <linearGradient id="veFill" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#164A3D" stopOpacity="0.68" />
                      <stop offset="100%" stopColor="#0C2620" stopOpacity="0.88" />
                    </linearGradient>
                    <filter id="veGlow" x="-25%" y="-25%" width="150%" height="150%">
                      <feGaussianBlur stdDeviation="4" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Silueta limpia de Venezuela */}
                  <path
                    d="M95,126 L128,84 L168,78 L194,95 L224,96 L278,100 L338,118 L398,114 L468,124 L518,162 L538,208 L512,244 L486,286 L464,342 L416,372 L364,358 L334,320 L306,298 L272,262 L222,246 L168,236 L118,224 L82,196 L72,158 Z"
                    fill="url(#veFill)"
                    stroke="#4CE0B3"
                    strokeOpacity="0.48"
                    strokeWidth="2"
                  />

                  {/* Arcos de conexión */}
                  {ARCOS_VE.map(([aId, bId]) => {
                    const a = CIUDADES_VE.find((c) => c.id === aId)!
                    const b = CIUDADES_VE.find((c) => c.id === bId)!
                    const activo = aId === ciudadActiva || bId === ciudadActiva
                    const mx = (a.x + b.x) / 2
                    const my = Math.min(a.y, b.y) - 34
                    return (
                      <path
                        key={`${aId}-${bId}`}
                        d={`M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`}
                        fill="none"
                        stroke={activo ? '#4CE0B3' : '#2BA887'}
                        strokeWidth={activo ? 3.2 : 1.6}
                        strokeOpacity={activo ? 0.96 : 0.42}
                        strokeDasharray={activo ? 'none' : '5 5'}
                        filter={activo ? 'url(#veGlow)' : undefined}
                      />
                    )
                  })}

                  {/* Nodos de ciudades */}
                  {CIUDADES_VE.map((c) => {
                    const activo = c.id === ciudadActiva
                    const labelY = c.id === 'caracas' || c.id === 'anzoategui' ? c.y - 16 : c.y + 24
                    return (
                      <g
                        key={c.id}
                        style={{ cursor: 'pointer' }}
                        onClick={() => setCiudadActiva(c.id)}
                      >
                        {activo && (
                          <circle cx={c.x} cy={c.y} r="16" fill="#4CE0B3" fillOpacity="0.24" />
                        )}
                        <circle
                          cx={c.x}
                          cy={c.y}
                          r={activo ? 7.5 : 5.5}
                          fill={activo ? '#4CE0B3' : '#DFFAF2'}
                          stroke="#071411"
                          strokeWidth="2"
                        />
                        <text
                          x={c.x}
                          y={labelY}
                          textAnchor="middle"
                          fill={activo ? '#FFFFFF' : '#BCE5DA'}
                          fontSize={activo ? '14' : '12'}
                          fontWeight={activo ? '800' : '600'}
                          fontFamily="Poppins, sans-serif"
                        >
                          {c.nombre}
                        </text>
                      </g>
                    )
                  })}
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* 6. CÓMO FUNCIONA EN 3 PASOS CINÉTICOS */}
        <section id="como-funciona" className="vg-section">
          <div className="vg-container">
            <div className="vg-sec-head">
              <h2 className="vg-sec-title">
                {modoPasos === 'pasajero' ? (
                  <>
                    Reserva o envía en <span>menos de 1 minuto</span>
                  </>
                ) : (
                  <>
                    Empieza a ganar <span>en 3 pasos simples</span>
                  </>
                )}
              </h2>
              <div className="vg-mode-switch" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={modoPasos === 'pasajero'}
                  className={`vg-mode-btn ${modoPasos === 'pasajero' ? 'is-active' : ''}`}
                  onClick={() => setModoPasos('pasajero')}
                >
                  Soy Pasajero
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={modoPasos === 'chofer'}
                  className={`vg-mode-btn ${modoPasos === 'chofer' ? 'is-active' : ''}`}
                  onClick={() => setModoPasos('chofer')}
                >
                  Soy Chofer
                </button>
              </div>
            </div>

            <div className="vg-steps-3">
              {pasos.map((p) => (
                <article key={p.num} className="vg-step-card">
                  <div className="vg-step-top">
                    <span className="vg-step-num">{p.num}</span>
                  </div>
                  <h3>{p.titulo}</h3>
                  <p>{p.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. BLOQUE DUAL: SEGURIDAD/CASHBACK + CHOFERES FUNDADORES */}
        <section id="choferes" className="vg-section">
          <div className="vg-container vg-split-2">
            <article className="vg-sec-card">
              <div>
                <div className="vg-eyebrow" style={{ marginBottom: 14 }}>
                  <span>Protección real en cada ruta</span>
                </div>
                <h3>Seguridad real y $5 de Cashback</h3>
                <p style={{ marginTop: 10, fontSize: 14.5, color: '#9EBCB4', lineHeight: 1.6 }}>
                  Construida para darte tranquilidad desde que reservas hasta que llegas a tu destino.
                </p>
              </div>

              <ul className="vg-sec-list">
                <li>
                  <CheckIcon />
                  <span>Verificación biométrica de rostro y cédula única por persona.</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Reembolso del 100 % si cancelas con 24 horas de anticipación.</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Billetera en bolívares y dólares a tasa oficial BCV + $5 Cashback en tu 1er viaje.</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Botón SOS, mapa GPS en vivo y teléfono liberado solo tras confirmar el pago.</span>
                </li>
              </ul>

              <div>
                <a href={URL_APP_WEB} target="_blank" rel="noreferrer" className="vg-btn vg-btn-outline">
                  Probar ViaGO ahora →
                </a>
              </div>
            </article>

            <article className="vg-driver-card">
              <div>
                <div
                  style={{
                    display: 'inline-block',
                    padding: '6px 13px',
                    borderRadius: 999,
                    background: 'rgba(6, 33, 27, 0.16)',
                    fontSize: 12,
                    fontWeight: 800,
                    letterSpacing: '0.07em',
                    textTransform: 'uppercase',
                    marginBottom: 14,
                  }}
                >
                  Programa Fundador
                </div>
                <h3>Choferes Fundadores · 0 % comisión</h3>
                <p style={{ marginTop: 10 }}>
                  Tus primeros 3 viajes van 100 % libres de comisión. Publica salidas, acepta encomiendas y cobra
                  directo en tu Wallet en la misma app.
                </p>
              </div>

              <ul className="vg-driver-list">
                <li>
                  <CheckIcon dark />
                  <span>Cambio en un toque entre Modo Chofer y Modo Cliente.</span>
                </li>
                <li>
                  <CheckIcon dark />
                  <span>Activa «Acepta mascotas» y «Lleva WiFi» para aparecer primero.</span>
                </li>
                <li>
                  <CheckIcon dark />
                  <span>Notificaciones inteligentes de pasajeros y paquetes buscando tu ruta.</span>
                </li>
                <li>
                  <CheckIcon dark />
                  <span>Registro ágil con licencia de 3ra y mapa visual de tus puestos.</span>
                </li>
              </ul>

              <div>
                <a href={URL_APP_WEB} target="_blank" rel="noreferrer" className="vg-btn vg-btn-white">
                  Registrarme como Chofer →
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* 8A. CONOCE A VIGO (100 % FIEL AL BROCHURE OFICIAL) */}
        <section id="vigo" className="vg-section">
          <div className="vg-container">
            <div className="vg-vigo-band">
              <div className="vg-vigo-portrait">
                <img
                  src="/img/vigo-frontal.png"
                  alt="Vigo, el copiloto oficial de ViaGO en Venezuela"
                />
              </div>

              <div>
                <div className="vg-eyebrow" style={{ marginBottom: 12 }}>
                  <span>Copiloto oficial de ViaGO</span>
                </div>
                <h2 className="vg-sec-title" style={{ textAlign: 'left', fontSize: 'clamp(26px, 3.2vw, 38px)' }}>
                  Conoce a <span>Vigo</span>
                </h2>
                <p className="vg-sec-sub" style={{ textAlign: 'left', marginTop: 10 }}>
                  Cercano, protector y siempre listo para acompañarte en carretera. «Viajar entre ciudades, mandar a tu
                  familia o enviar un paquete nunca debería dar miedo. Para eso estoy contigo en cada ruta.»
                </p>

                <div className="vg-quotes-row">
                  <div className="vg-quote">“Tranquilo, escoges tu puesto y ves quién va a tu lado.”</div>
                  <div className="vg-quote">“Aquí tu mascota no se queda en casa: ¡también dice GO!”</div>
                  <div className="vg-quote">“Apenas llegas a tu destino, tu bono ya está en la wallet.”</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8B. PREGUNTAS FRECUENTES */}
        <section id="preguntas" className="vg-section">
          <div className="vg-container">
            <div className="vg-sec-head">
              <h2 className="vg-sec-title">
                Preguntas <span>frecuentes</span>
              </h2>
            </div>

            <div className="vg-faq-list">
              {FAQS.map((item, idx) => {
                const abierta = faqAbierta === idx
                return (
                  <div key={item.q} className="vg-faq-item">
                    <button
                      type="button"
                      className="vg-faq-q"
                      aria-expanded={abierta}
                      onClick={() => setFaqAbierta(abierta ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <span style={{ color: '#4CE0B3', fontSize: 22, lineHeight: 1 }}>
                        {abierta ? '−' : '+'}
                      </span>
                    </button>
                    {abierta && <div className="vg-faq-a">{item.a}</div>}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* 8C. BANNER FINAL DE DESCARGA CON VIGO OFICIAL + QR REAL */}
        <section id="descargar" className="vg-section" style={{ paddingBottom: 24 }}>
          <div className="vg-container">
            <div className="vg-final-cta">
              <div>
                <h2>Empieza a moverte con ViaGO</h2>
                <p className="vg-final-slogan">Rapidez y confianza para ti y tus envíos</p>
                <p style={{ marginTop: 10, fontSize: 14.5, color: '#BCE5DA', maxWidth: 520 }}>
                  Descarga la app oficial para iPhone y Android o entra directo desde el navegador. Escanea el código QR
                  con la cámara de tu teléfono.
                </p>

                <div className="vg-qr-row">
                  {qrDataUrl && (
                    <div className="vg-qr-card">
                      <img src={qrDataUrl} alt="Código QR para abrir ViaGO" />
                    </div>
                  )}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <StoreBadges compact />
                    <a
                      href={URL_APP_WEB}
                      target="_blank"
                      rel="noreferrer"
                      style={{ fontSize: 13.5, fontWeight: 700, color: '#4CE0B3' }}
                    >
                      O abre ViaGO Web ahora mismo →
                    </a>
                  </div>
                </div>
              </div>

              <img
                src="/img/vigo-viaje.png"
                alt="Vigo oficial despidiéndose listo para viajar"
                className="vg-final-vigo"
              />
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="vg-footer">
        <div className="vg-container vg-footer-row">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src="/img/logo-w.png" alt="ViaGO" style={{ height: 24, width: 'auto' }} />
            <span>· Rapidez y confianza para ti y tus envíos</span>
          </div>

          <div className="vg-footer-links">
            <a href={`${URL_APP_WEB}/terminos`} target="_blank" rel="noreferrer">
              Términos y condiciones
            </a>
            <a href={`${URL_APP_WEB}/privacidad`} target="_blank" rel="noreferrer">
              Privacidad
            </a>
            <a href={`${URL_APP_WEB}/ayuda`} target="_blank" rel="noreferrer">
              Centro de ayuda
            </a>
            <a href={URL_WHATSAPP} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </div>

          <div>© 2026 ViaGO · Web Bonding, C.A. · Venezuela</div>
        </div>
      </footer>
    </div>
  )
}
