import { useEffect, useState } from 'react'
import QRCode from 'qrcode'

const URL_LEGAL_BASE = 'https://viago-app.onrender.com'
const URL_QR_TIENDAS = 'https://viago-landing.onrender.com/ir-app'
const URL_APP_STORE = 'https://apps.apple.com/app/id6850213251'
const URL_PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.viagove.app'
const URL_WHATSAPP =
  'https://wa.me/584220579731?text=Hola%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n%20sobre%20ViaGO'

type Corredor = {
  destino: string
  detalle: string
  duracion: string
}

type CiudadHub = {
  id: string
  nombre: string
  estado: string
  salidas: Corredor[]
}

const CIUDADES_HUB: CiudadHub[] = [
  {
    id: 'ciudad-bolivar',
    nombre: 'Ciudad Bolívar',
    estado: 'Bolívar',
    salidas: [
      { destino: 'Caracas', detalle: 'Sedán 4p y camioneta 6p con aire y WiFi', duracion: '7 h 30' },
      { destino: 'Puerto Ordaz', detalle: 'Salidas diarias y encomiendas el mismo día', duracion: '1 h 15' },
      { destino: 'Barcelona / Lechería', detalle: 'Corredor oriental con entrega por PIN', duracion: '4 h 10' },
    ],
  },
  {
    id: 'puerto-ordaz',
    nombre: 'Puerto Ordaz',
    estado: 'Bolívar',
    salidas: [
      { destino: 'Ciudad Bolívar', detalle: 'Puestos individuales o carro completo', duracion: '1 h 15' },
      { destino: 'Caracas', detalle: 'Choferes verificados con ruta GPS en vivo', duracion: '8 h 20' },
      { destino: 'Anzoátegui', detalle: 'Pasajeros, mascotas por peso y paquetes', duracion: '4 h 45' },
    ],
  },
  {
    id: 'anzoategui',
    nombre: 'Anzoátegui',
    estado: 'Oriente',
    salidas: [
      { destino: 'Caracas', detalle: 'Barcelona y Puerto La Cruz directo a La Bandera', duracion: '4 h 20' },
      { destino: 'Ciudad Bolívar', detalle: 'Viajes diarios y subasta de encomiendas', duracion: '4 h 10' },
      { destino: 'Puerto Ordaz', detalle: 'Vehículos verificados y Pet Friendly', duracion: '4 h 45' },
    ],
  },
  {
    id: 'caracas',
    nombre: 'Caracas',
    estado: 'Distrito Capital',
    salidas: [
      { destino: 'Acarigua / Araure', detalle: 'Corredor llanero con múltiples horarios', duracion: '4 h 30' },
      { destino: 'Barquisimeto', detalle: 'Puestos verificados y pagos a tasa BCV', duracion: '4 h 40' },
      { destino: 'Ciudad Bolívar / Puerto Ordaz', detalle: 'Rutas directas hacia todo Oriente', duracion: '7 h 30' },
    ],
  },
  {
    id: 'barquisimeto',
    nombre: 'Barquisimeto',
    estado: 'Lara',
    salidas: [
      { destino: 'Caracas', detalle: 'Salidas en la mañana y tarde con boleto QR', duracion: '4 h 40' },
      { destino: 'Acarigua', detalle: 'Conexión rápida con encomiendas puerta a puerta', duracion: '1 h 10' },
      { destino: 'Valencia', detalle: 'Choferes verificados y viaje asistido', duracion: '2 h 45' },
    ],
  },
  {
    id: 'acarigua',
    nombre: 'Acarigua',
    estado: 'Portuguesa',
    salidas: [
      { destino: 'Caracas', detalle: 'Salida habitual Plaza Bolívar a La Bandera', duracion: '4 h 30' },
      { destino: 'Barquisimeto', detalle: 'Viajes diarios y entrega segura con PIN', duracion: '1 h 10' },
      { destino: 'Barinas / Valencia', detalle: 'Puestos individuales o vehículo privado', duracion: '2 h 30' },
    ],
  },
]

const CIUDADES_TABLERO = [
  'Ciudad Bolívar',
  'Puerto Ordaz',
  'Anzoátegui',
  'Caracas',
  'Barquisimeto',
  'Acarigua',
  'Valencia',
  'Maracaibo',
  'Los Pijiguaos',
  '335 municipios de Venezuela',
]

const FAQS = [
  {
    q: '¿Cómo recibo el bono de $5 de Cashback?',
    a: 'Te registras en ViaGO, completas tu primer viaje interurbano y calificas al chofer. Al terminar, los $5 se acreditan en tu billetera para usarlos en viajes o encomiendas.',
  },
  {
    q: '¿Qué hago si no hay viaje publicado a la hora que quiero salir?',
    a: 'Publicas tu solicitud con origen, destino, fecha, acompañantes y mascotas. ViaGO avisa a los choferes verificados más cercanos para que te envíen sus precios directo en la app.',
  },
  {
    q: '¿Cómo protegen un Viaje Asistido o una Encomienda?',
    a: 'Se genera un PIN de 4 dígitos que solo conoce quien recibe en destino. Puedes seguir la ruta en el mapa GPS en vivo y el chofer solo cierra la entrega al validar ese código.',
  },
  {
    q: '¿Cómo funciona viajar con mi mascota?',
    a: 'Escoges su tamaño por peso (Pequeña menos de 8 kg, Mediana de 8 a 18 kg o Grande más de 18 kg). Puede viajar siempre contigo o en traslado asistido con choferes Pet Friendly.',
  },
  {
    q: '¿Qué pasa si cancelo mi reserva?',
    a: 'Si cancelas con al menos 24 horas de anticipación recibes el 100 % de reembolso en tu billetera ViaGO. Todos los montos en bolívares se calculan a tasa oficial BCV.',
  },
  {
    q: '¿Cómo empiezo a conducir con 0 % de comisión?',
    a: 'En la misma app cambias a Modo Chofer, verificas tu cédula y tu vehículo con licencia de 3ra, y tus primeros 3 viajes van completamente libres de comisión.',
  },
]

function StoreLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className="stores" style={compact ? { marginTop: 0 } : undefined}>
      <a href={URL_APP_STORE} target="_blank" rel="noreferrer" className="store-link">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.09-.52 2.72-1.3z" />
        </svg>
        <span>
          <span className="store-k">Descárgala en</span>
          <span className="store-v">App Store</span>
        </span>
      </a>
      <a href={URL_PLAY_STORE} target="_blank" rel="noreferrer" className="store-link">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M3.609 1.814 13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893 2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198 2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658 16.8 8.99l-2.302 2.302-8.634-8.634z" />
        </svg>
        <span>
          <span className="store-k">Disponible en</span>
          <span className="store-v">Google Play</span>
        </span>
      </a>
    </div>
  )
}

export function App() {
  const [tipoVehiculo, setTipoVehiculo] = useState<'sedan' | 'camioneta'>('sedan')
  const [puestos, setPuestos] = useState<string[]>(['copiloto'])
  const [hubId, setHubId] = useState<string>('ciudad-bolivar')
  const [modoPasos, setModoPasos] = useState<'pasajero' | 'chofer'>('pasajero')
  const [faqIdx, setFaqIdx] = useState<number>(0)
  const [qrUrl, setQrUrl] = useState<string>('')

  useEffect(() => {
    // Redirección inteligente del QR (/ir-app) directo a App Store en iOS o Google Play en Android
    if (window.location.pathname === '/ir-app') {
      const ua = navigator.userAgent || ''
      if (/iPhone|iPad|iPod/i.test(ua)) {
        window.location.replace(URL_APP_STORE)
        return
      }
      if (/Android/i.test(ua)) {
        window.location.replace(URL_PLAY_STORE)
        return
      }
      window.history.replaceState(null, '', '/#descargar')
      document.getElementById('descargar')?.scrollIntoView()
    }
  }, [])

  useEffect(() => {
    void QRCode.toDataURL(URL_QR_TIENDAS, {
      width: 240,
      margin: 1,
      color: { dark: '#081310', light: '#FFFFFF' },
    }).then(setQrUrl)
  }, [])

  // Revelado limpio en un solo paso al hacer scroll
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    if (typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }
      },
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const listaPuestos =
    tipoVehiculo === 'sedan'
      ? [
          { id: 'copiloto', label: 'Copiloto' },
          { id: 'tras-izq', label: 'Atrás izq.' },
          { id: 'tras-der', label: 'Atrás der.' },
        ]
      : [
          { id: 'copiloto', label: 'Copiloto' },
          { id: 'fila2-izq', label: 'Fila 2 izq.' },
          { id: 'fila2-der', label: 'Fila 2 der.' },
          { id: 'fila3-izq', label: 'Fila 3 izq.' },
          { id: 'fila3-der', label: 'Fila 3 der.' },
        ]

  function togglePuesto(id: string) {
    setPuestos((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((x) => x !== id) : prev) : [...prev, id],
    )
  }

  function cambiarVehiculo(v: 'sedan' | 'camioneta') {
    setTipoVehiculo(v)
    setPuestos(['copiloto'])
  }

  const precioPuesto = tipoVehiculo === 'sedan' ? 25 : 28
  const totalEstimado = puestos.length * precioPuesto
  const hubActivo = CIUDADES_HUB.find((h) => h.id === hubId) ?? CIUDADES_HUB[0]

  const pasos =
    modoPasos === 'pasajero'
      ? [
          {
            n: '1',
            t: 'Indica quién viaja y a dónde vas',
            d: 'Agrega acompañantes adultos o niños, activa si llevas mascota por peso y selecciona origen, destino y fecha.',
          },
          {
            n: '2',
            t: 'Elige tu chofer y tu puesto',
            d: 'Ves la foto real del carro, sus calificaciones, si lleva WiFi o acepta mascotas, y escoges el asiento exacto.',
          },
          {
            n: '3',
            t: 'Paga a tasa BCV y sigue el viaje',
            d: 'Pago Móvil o efectivo al chofer, boleto QR guardado en tu teléfono, mapa GPS en vivo y entrega con PIN.',
          },
        ]
      : [
          {
            n: '1',
            t: 'Valida tu cuenta y tu vehículo',
            d: 'Subes tu cédula, licencia de 3ra y la foto de tu carro una sola vez. Pasajero y chofer conviven en la misma app.',
          },
          {
            n: '2',
            t: 'Publica salidas o responde avisos',
            d: 'Marcas los puestos que ya llevas ocupados en el mapa del vehículo y recibes solicitudes de pasajeros y encomiendas.',
          },
          {
            n: '3',
            t: 'Quédate con el 100 % al empezar',
            d: 'Tus primeros 3 viajes tienen 0 % de comisión. Cierras las entregas con PIN y ves tu saldo directo en tu Wallet.',
          },
        ]

  return (
    <>
      {/* NAVEGACIÓN SUPERIOR LIMPIA */}
      <header className="topbar">
        <div className="wrap topbar-inner">
          <a href="#inicio" className="brand-mark" aria-label="ViaGO Inicio">
            <img src="/img/logo-w.png" alt="ViaGO" />
          </a>

          <nav className="nav-links" aria-label="Secciones principales">
            <a href="#servicios">Servicios</a>
            <a href="#cobertura">Rutas</a>
            <a href="#como-funciona">Cómo funciona</a>
            <a href="#choferes">Choferes</a>
            <a href="#vigo">Vigo</a>
          </nav>

          <div className="nav-right">
            <a href="#descargar" className="btn btn-aqua btn-sm">
              Descargar app
            </a>
          </div>
        </div>
      </header>

      <main id="inicio">
        {/* 1. HERO OSCURO DE ALTO CONTRASTE */}
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <p className="hero-kicker">Venezuela, de ciudad a ciudad</p>
              <h1 className="hero-h1">
                Viaja entre ciudades.
                <br />
                Envía <em>sin miedo.</em>
              </h1>

              <p className="hero-slogan">Rapidez y confianza para ti y tus envíos</p>

              <p className="hero-desc">
                Escoge tu puesto con choferes verificados, manda a tu familia con seguimiento GPS y PIN de entrega,
                subasta encomiendas puerta a puerta y viaja con tu mascota en una sola app.
              </p>

              <div className="hero-actions">
                <a href="#descargar" className="btn btn-aqua">
                  Descargar la app
                </a>
                <a href="#choferes" className="btn btn-line-light">
                  Conducir con 0 % comisión
                </a>
              </div>

              <StoreLinks />

              <div className="hero-facts">
                <div>
                  <div className="fact-v num">335</div>
                  <div className="fact-l">Municipios de Venezuela cubiertos</div>
                </div>
                <div>
                  <div className="fact-v num">$5</div>
                  <div className="fact-l">Cashback al completar tu primer viaje</div>
                </div>
                <div>
                  <div className="fact-v num">0 %</div>
                  <div className="fact-l">Comisión en tus primeros 3 viajes de chofer</div>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-stage-floor" aria-hidden="true" />
              <div className="hero-device">
                <img src="/img/app-inicio.png" alt="Interfaz real de ViaGO mostrando rutas y servicios" />
              </div>
              <img
                src="/img/vigo-viaje.png"
                alt="Vigo, mascota oficial de ViaGO en pose de viaje con su maleta"
                className="hero-vigo"
              />
            </div>
          </div>
        </section>

        {/* 2. TABLERO DE CIUDADES HORIZONTAL */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[...CIUDADES_TABLERO, ...CIUDADES_TABLERO].map((c, idx) => (
              <span key={`${c}-${idx}`} className="ticker-city">
                {c}
                <b>/</b>
              </span>
            ))}
          </div>
        </div>

        {/* 3. BLOQUE DIURNO EDITORIAL (#F6FAF8) — SERVICIOS REALES SIN CAJAS GENÉRICAS */}
        <section id="servicios" className="band-day">
          <div className="wrap">
            <div className="section-intro reveal">
              <h2 className="h2-editorial">
                Todo lo que mueves por carretera, resuelto en un mismo lugar.
              </h2>
              <p className="lead-day">
                Sin adivinar con quién te montas ni regatear a ciegas por WhatsApp. Ves el vehículo real, confirmas el
                monto en bolívares a tasa BCV y guardas tu boleto QR.
              </p>
            </div>

            {/* Sub-bloque interactivo: Mapa de puestos del vehículo */}
            <div className="seat-showcase reveal">
              <div className="seat-copy">
                <h3>Escoge tu puesto antes de salir</h3>
                <p>
                  Reserva un puesto individual, suma acompañantes adultos o niños con sus datos o alquila el carro
                  completo para tu familia. Cada boleto incluye bolso de mano hasta 10 kg y maleta hasta 23 kg.
                </p>

                <dl className="seat-specs">
                  <div>
                    <dt>Vehículos verificados</dt>
                    <dd>Sedán 4p y SUV 6p</dd>
                  </div>
                  <div>
                    <dt>Cancelación flexible</dt>
                    <dd>100 % con 24 h</dd>
                  </div>
                  <div>
                    <dt>Pago transparente</dt>
                    <dd>Tasa oficial BCV</dd>
                  </div>
                </dl>
              </div>

              <div className="vehicle-stage">
                <div className="car-blueprint">
                  <div className="car-glass" />
                  <div className="car-seats">
                    <button type="button" className="seat-btn is-driver" disabled>
                      Chofer
                    </button>
                    {listaPuestos.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        className={`seat-btn ${puestos.includes(s.id) ? 'is-selected' : ''}`}
                        onClick={() => togglePuesto(s.id)}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="vehicle-summary">
                  <div className="vehicle-mode-row" role="tablist" aria-label="Tipo de vehículo">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={tipoVehiculo === 'sedan'}
                      className={`vehicle-mode-btn ${tipoVehiculo === 'sedan' ? 'is-active' : ''}`}
                      onClick={() => cambiarVehiculo('sedan')}
                    >
                      Sedán 4p
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={tipoVehiculo === 'camioneta'}
                      className={`vehicle-mode-btn ${tipoVehiculo === 'camioneta' ? 'is-active' : ''}`}
                      onClick={() => cambiarVehiculo('camioneta')}
                    >
                      Camioneta 6p
                    </button>
                  </div>

                  <div>
                    <div className="vehicle-route">Ciudad Bolívar a Caracas</div>
                    <p className="vehicle-note" style={{ marginTop: 4 }}>
                      Toca los asientos del carro para probar la reserva múltiple.
                    </p>
                  </div>

                  <div className="vehicle-price-box">
                    <div>
                      <div className="vehicle-note">
                        {puestos.length} {puestos.length === 1 ? 'puesto elegido' : 'puestos elegidos'}
                      </div>
                      <div className="vehicle-price num">${totalEstimado},00</div>
                    </div>
                    <a href="#descargar" className="btn btn-night btn-sm">
                      Descargar para reservar
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* 3 columnas editoriales separadas por filetes */}
            <div className="editorial-trio reveal">
              <article className="trio-col">
                <div>
                  <div className="trio-idx num">01</div>
                  <h3>Viaje asistido con entrega por PIN</h3>
                  <p>
                    Cuando viaja tu mamá, tus abuelos o un menor, sigues la ubicación en tiempo real desde tu teléfono.
                    El recorrido solo se marca entregado cuando el familiar en destino da el PIN de 4 dígitos.
                  </p>
                </div>
                <div className="trio-artifact">
                  <div className="pin-strip num" aria-label="Ejemplo de código PIN de entrega">
                    <span>4</span>
                    <span>8</span>
                    <span>2</span>
                    <span>9</span>
                  </div>
                  <div className="pin-caption">PIN secreto de entrega familiar</div>
                </div>
              </article>

              <article className="trio-col">
                <div>
                  <div className="trio-idx num">02</div>
                  <h3>Encomiendas por subasta directa</h3>
                  <p>
                    Subes la foto del paquete cerrado, indicas su valor declarado y recibes ofertas de choferes que ya
                    cubren esa carretera. Negocias dentro del chat protegido y cierras con PIN.
                  </p>
                </div>
                <div className="trio-artifact">
                  <img src="/img/caja-3d.png" alt="Paquete sellado con cinta aguamarina de ViaGO" className="parcel-img" />
                </div>
              </article>

              <article className="trio-col">
                <div>
                  <div className="trio-idx num">03</div>
                  <h3>Pet Friendly por peso real</h3>
                  <p>
                    Aquí tu mascota no se queda en casa: también dice ¡GO! Viaja contigo o en traslado asistido con
                    choferes Pet Friendly y categorías claras por peso.
                  </p>
                </div>
                <div className="trio-artifact">
                  <div className="pet-artifact">
                    <div className="pet-weights">
                      <span>Pequeña &lt;8 kg</span>
                      <span>Mediana 8–18 kg</span>
                      <span>Grande &gt;18 kg</span>
                    </div>
                    <img
                      src="/img/vigo-frontal.png"
                      alt="Vigo oficial en vista frontal con chaqueta aguamarina ViaGO"
                      className="pet-vigo"
                    />
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 4. TABLERO DE CORREDORES + 5. CÓMO FUNCIONA */}
        <section id="cobertura" className="band-night">
          <div className="wrap">
            <div className="corridor-grid reveal">
              <div>
                <h2 className="h2-editorial">
                  Todas las ciudades y municipios de Venezuela, sin restricciones.
                </h2>
                <p style={{ marginTop: 16, fontSize: 16, color: '#9AB5AD', lineHeight: 1.65, maxWidth: 490 }}>
                  Desde Ciudad Bolívar y Puerto Ordaz hasta Caracas, Barquisimeto, Acarigua o Los Pijiguaos. Si no hay
                  salida publicada en tu horario, subes tu solicitud y los choferes de tu zona te escriben.
                </p>

                <div className="city-tabs" role="tablist" aria-label="Seleccionar ciudad de salida">
                  {CIUDADES_HUB.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      role="tab"
                      aria-selected={hubId === c.id}
                      className={`city-tab ${hubId === c.id ? 'is-active' : ''}`}
                      onClick={() => setHubId(c.id)}
                    >
                      {c.nombre}
                    </button>
                  ))}
                </div>
              </div>

              <div className="board-panel">
                <div className="board-head">
                  <div>
                    <div style={{ fontSize: 12, color: '#9AB5AD' }}>Salidas frecuentes desde</div>
                    <div className="board-origin">
                      {hubActivo.nombre}, {hubActivo.estado}
                    </div>
                  </div>
                  <img
                    src="/img/venezuela-silueta.png"
                    alt="Silueta oficial de Venezuela"
                    className="board-sil"
                  />
                </div>

                <ul className="board-rows">
                  {hubActivo.salidas.map((s) => (
                    <li key={s.destino} className="board-row">
                      <div>
                        <div className="board-dest">
                          {hubActivo.nombre} a {s.destino}
                        </div>
                        <div className="board-meta">{s.detalle}</div>
                      </div>
                      <span className="board-time num">{s.duracion}</span>
                    </li>
                  ))}
                </ul>

                <div className="board-foot">
                  <span>¿Necesitas otra hora o ciudad?</span>
                  <a href="#descargar" className="link-quiet">
                    Pídelo desde la app
                  </a>
                </div>
              </div>
            </div>

            {/* 5. CÓMO FUNCIONA (LÍNEA EDITORIAL) */}
            <div id="como-funciona" className="steps-band reveal">
              <div className="steps-top">
                <h2 className="h2-editorial">
                  {modoPasos === 'pasajero'
                    ? 'Tres pasos para salir en ruta.'
                    : 'Tres pasos para llenar tu vehículo.'}
                </h2>

                <div className="seg-switch" role="tablist" aria-label="Elegir perfil">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={modoPasos === 'pasajero'}
                    className={`seg-btn ${modoPasos === 'pasajero' ? 'is-active' : ''}`}
                    onClick={() => setModoPasos('pasajero')}
                  >
                    Pasajeros
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={modoPasos === 'chofer'}
                    className={`seg-btn ${modoPasos === 'chofer' ? 'is-active' : ''}`}
                    onClick={() => setModoPasos('chofer')}
                  >
                    Choferes
                  </button>
                </div>
              </div>

              <div className="steps-rail">
                {pasos.map((p) => (
                  <article key={p.n} className="step-col">
                    <div className="step-n num">{p.n}</div>
                    <h3>{p.t}</h3>
                    <p>{p.d}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. SPLIT DE CONVERSIÓN A ANCHO COMPLETO */}
        <section id="choferes" className="split-band">
          <div className="split-half split-left reveal">
            <div>
              <div className="split-big num">$5</div>
              <h3>De regalo en tu billetera al completar tu primer viaje</h3>
            </div>

            <ul className="split-list">
              <li>Verificación biométrica de rostro y cédula única por cuenta</li>
              <li>Reembolso del 100 % si cancelas 24 horas antes de la salida</li>
              <li>Teléfono protegido que solo se libera tras confirmar el pago</li>
              <li>Botón SOS, boleto QR sin señal y seguimiento GPS en vivo</li>
            </ul>

            <div>
              <a href="#descargar" className="btn btn-aqua">
                Descargar para empezar
              </a>
            </div>
          </div>

          <div className="split-half split-right reveal">
            <div>
              <div className="split-big num">0 %</div>
              <h3>De comisión en tus primeros 3 viajes como chofer fundador</h3>
            </div>

            <ul className="split-list">
              <li>Recibes el 100 % de tus puestos, equipaje extra y encomiendas</li>
              <li>Cambia entre Modo Chofer y Modo Cliente con un solo toque</li>
              <li>Activa «Acepta mascotas» y «Lleva WiFi» para aparecer primero</li>
              <li>Registro ágil con licencia de 3ra y mapa visual de tus asientos</li>
            </ul>

            <div>
              <a href="#descargar" className="btn btn-night">
                Descargar y ser chofer
              </a>
            </div>
          </div>
        </section>

        {/* 7. CONOCE A VIGO (100 % FIEL AL BROCHURE) + PREGUNTAS FRECUENTES */}
        <section id="vigo" className="band-day">
          <div className="wrap">
            <div className="vigo-spread reveal">
              <div className="vigo-frame">
                <img
                  src="/img/vigo-frontal.png"
                  alt="Vigo, el copiloto oficial de ViaGO en Venezuela"
                />
              </div>

              <div>
                <h2 className="h2-editorial">Conoce a Vigo, tu copiloto en carretera.</h2>
                <p className="lead-day" style={{ marginTop: 14, maxWidth: 640 }}>
                  Viajar entre estados o confiar una encomienda gira alrededor de una sola palabra: confianza. Vigo te
                  acompaña en cada paso de la app con un trato cercano, claro y sin vueltas.
                </p>

                <div className="vigo-quotes">
                  <blockquote>“Tranquilo, escoges tu puesto y ves quién va a tu lado.”</blockquote>
                  <blockquote>“Aquí tu mascota no se queda en casa: ¡también dice GO!”</blockquote>
                  <blockquote>“Apenas llegas a tu destino, tu bono ya está en la wallet.”</blockquote>
                </div>
              </div>
            </div>

            <div id="preguntas" className="faq-wrap reveal">
              <div>
                <h2 className="h2-editorial" style={{ fontSize: 'clamp(28px, 3.4vw, 42px)' }}>
                  Dudas claras, respuestas directas.
                </h2>
                <p className="lead-day" style={{ marginTop: 12 }}>
                  ¿Tienes una pregunta puntual sobre rutas o registro de choferes? Escríbenos directo por WhatsApp.
                </p>
                <div style={{ marginTop: 22 }}>
                  <a href={URL_WHATSAPP} target="_blank" rel="noreferrer" className="btn btn-night btn-sm">
                    Escribir por WhatsApp
                  </a>
                </div>
              </div>

              <div className="faq-list">
                {FAQS.map((f, idx) => {
                  const open = faqIdx === idx
                  return (
                    <div key={f.q} className="faq-row">
                      <button
                        type="button"
                        className="faq-btn"
                        aria-expanded={open}
                        onClick={() => setFaqIdx(open ? -1 : idx)}
                      >
                        <span>{f.q}</span>
                        <span className="faq-sign">{open ? '−' : '+'}</span>
                      </button>
                      {open && <div className="faq-ans">{f.a}</div>}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 8. CIERRE DE DESCARGA CON QR REAL + FOOTER */}
        <section id="descargar" className="closing">
          <div className="wrap">
            <div className="closing-grid reveal">
              <div>
                <h2>Viaja tranquilo por toda Venezuela.</h2>
                <p className="closing-slogan">Rapidez y confianza para ti y tus envíos</p>

                <div className="qr-block">
                  {qrUrl && (
                    <div className="qr-box">
                      <img src={qrUrl} alt="Código QR para abrir la app de ViaGO" />
                    </div>
                  )}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <StoreLinks compact />
                    <span style={{ fontSize: 13, color: '#9AB5AD' }}>
                      Escanea el QR con tu iPhone o Android para ir directo a tu tienda.
                    </span>
                  </div>
                </div>
              </div>

              <img
                src="/img/vigo-viaje.png"
                alt="Vigo listo para viajar con su maleta oficial ViaGO"
                className="closing-vigo"
              />
            </div>

            <footer className="footer-row">
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <img src="/img/logo-w.png" alt="ViaGO" style={{ height: 22, width: 'auto' }} />
                <span>Rapidez y confianza para ti y tus envíos</span>
              </div>

              <div className="footer-links">
                <a href={`${URL_LEGAL_BASE}/terminos`} target="_blank" rel="noreferrer">
                  Términos
                </a>
                <a href={`${URL_LEGAL_BASE}/privacidad`} target="_blank" rel="noreferrer">
                  Privacidad
                </a>
                <a href={`${URL_LEGAL_BASE}/ayuda`} target="_blank" rel="noreferrer">
                  Ayuda
                </a>
                <a href={URL_WHATSAPP} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </div>

              <div>© 2026 ViaGO, Web Bonding, C.A.</div>
            </footer>
          </div>
        </section>
      </main>
    </>
  )
}
