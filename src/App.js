import { useState } from 'react';
import QRCode from 'qrcode';
import './App.css';

const QR_SIZES = [
  { label: '150 × 150 px', value: 150 },
  { label: '250 × 250 px', value: 250 },
  { label: '400 × 400 px', value: 400 },
  { label: '600 × 600 px', value: 600 },
];

/* ── Inline SVG icons (no external deps) ── */
const IconQR = ({ size = 22 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="currentColor" viewBox="0 0 16 16">
    <path d="M2 2h2v2H2V2Z" />
    <path d="M6 0v6H0V0h6ZM5 1H1v4h4V1ZM4 12H2v2h2v-2Z" />
    <path d="M6 10v6H0v-6h6Zm-5 1v4h4v-4H1Zm11-9h2v2h-2V2Z" />
    <path d="M10 0v6h6V0h-6Zm5 1v4h-4V1h4ZM8 1V0h1v2H8v2H7V1h1Zm0 5V4h1v2H8ZM6 8V7h1V6h1v2h1V7h5v1h-4v1H7V8H6Zm0 0v1H2V8H1v1H0V7h3v1h3Zm10 1h-1V7h1v2Zm-1 0h-1v2h2v-1h-1V9Zm-4 0h2v1h-1v1h-1V9Zm2 3v-1h-1v1h-1v1H9v1h3v-2h1Zm0 0h3v1h-2v1h-1v-2Zm-4-1v1h1v-2H7v1h2Z" />
    <path d="M7 12h1v3h4v1H7v-4Zm9 2v2h-3v-1h2v-1h1Z" />
  </svg>
);

const IconLink = ({ size = 17 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="currentColor" viewBox="0 0 16 16">
    <path d="M4.715 6.542 3.343 7.914a3 3 0 1 0 4.243 4.243l1.828-1.829A3 3 0 0 0 8.586 5.5L8 6.086a1 1 0 0 0-.154.199 2 2 0 0 1 .861 3.337L6.88 11.45a2 2 0 1 1-2.83-2.83l.793-.792a4 4 0 0 1-.128-1.287z" />
    <path d="M6.586 4.672A3 3 0 0 0 7.414 9.5l.775-.776a2 2 0 0 1-.896-3.346L9.12 3.55a2 2 0 1 1 2.83 2.83l-.793.792c.112.42.155.855.128 1.287l1.372-1.372a3 3 0 1 0-4.243-4.243z" />
  </svg>
);

const IconDownload = ({ size = 15 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="currentColor" viewBox="0 0 16 16">
    <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z" />
    <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708z" />
  </svg>
);

const IconWarn = ({ size = 15 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="currentColor" viewBox="0 0 16 16">
    <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
    <path d="M7.002 11a1 1 0 1 1 2 0 1 1 0 0 1-2 0zM7.1 4.995a.905.905 0 1 1 1.8 0l-.35 3.507a.553.553 0 0 1-1.1 0z" />
  </svg>
);

const IconScan = ({ size = 36 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="currentColor" viewBox="0 0 16 16">
    <path d="M0 .5A.5.5 0 0 1 .5 0h3a.5.5 0 0 1 0 1H1v2.5a.5.5 0 0 1-1 0zm12 0a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-1 0V1h-2.5a.5.5 0 0 1-.5-.5M.5 12a.5.5 0 0 1 .5.5V15h2.5a.5.5 0 0 1 0 1h-3a.5.5 0 0 1-.5-.5v-3a.5.5 0 0 1 .5-.5m15 0a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1 0-1H15v-2.5a.5.5 0 0 1 .5-.5M11 2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM5 3v2h6V3zm6 7a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1zm-6 1v2h6v-2z" />
  </svg>
);

export default function App() {
  const [urlInput, setUrlInput]     = useState('');
  const [size, setSize]             = useState(250);
  const [darkColor, setDarkColor]   = useState('#000000');
  const [lightColor, setLightColor] = useState('#ffffff');
  const [qrData, setQrData]         = useState('');
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState('');
  const [qrKey, setQrKey]           = useState(0); // forces re-animation

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!urlInput.trim()) {
      setError('Por favor ingresa una URL o texto.');
      return;
    }
    setError('');
    setLoading(true);

    try {
      const dataUrl = await QRCode.toDataURL(urlInput.trim(), {
        width: Number(size),
        margin: 2,
        color: { dark: darkColor, light: lightColor },
      });
      setQrData(dataUrl);
      setQrKey(k => k + 1);
    } catch (err) {
      setError('No se pudo generar el código QR. Verifica la entrada.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Ambient background */}
      <div className="qr-bg">
        <div className="qr-bg__orb qr-bg__orb--1" />
        <div className="qr-bg__orb qr-bg__orb--2" />
        <div className="qr-bg__orb qr-bg__orb--3" />
      </div>

      <main className="qr-page">
        <div className="qr-card">

          {/* ── Header ── */}
          <header className="qr-header">
            <div className="qr-icon-wrap">
              <IconQR size={22} />
            </div>
            <h1 className="qr-title">
              Genera tu<br />
              <span>Código QR</span>
            </h1>
          </header>

          {/* ── Form ── */}
          <form className="qr-form" onSubmit={handleSubmit}>

            {/* URL input */}
            <div>
              <label className="qr-field-label" htmlFor="qr-url">URL o Texto</label>
              <div className="qr-input-wrap">
                <IconLink size={17} />
                <input
                  id="qr-url"
                  className="qr-input"
                  type="text"
                  placeholder="https://ejemplo.com"
                  value={urlInput}
                  onChange={(e) => { setUrlInput(e.target.value); setError(''); }}
                  autoComplete="off"
                  spellCheck={false}
                />
              </div>
            </div>

            {/* Size + Colors row */}
            <div className="qr-controls-row">
              <div>
                <label className="qr-field-label" htmlFor="qr-size">Tamaño</label>
                <select
                  id="qr-size"
                  className="qr-select"
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                >
                  {QR_SIZES.map(s => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="qr-field-label">Colores</label>
                <div className="qr-color-group">
                  <div className="qr-color-item">
                    <label>Módulos</label>
                    <div className="qr-color-input-wrap">
                      <input
                        type="color"
                        value={darkColor}
                        onChange={(e) => setDarkColor(e.target.value)}
                        title="Color de módulos"
                      />
                      <span className="qr-color-hex">{darkColor}</span>
                    </div>
                  </div>
                  <div className="qr-color-item">
                    <label>Fondo</label>
                    <div className="qr-color-input-wrap">
                      <input
                        type="color"
                        value={lightColor}
                        onChange={(e) => setLightColor(e.target.value)}
                        title="Color de fondo"
                      />
                      <span className="qr-color-hex">{lightColor}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="qr-error">
                <IconWarn size={15} />
                {error}
              </div>
            )}

            {/* Submit */}
            <button className="qr-btn" type="submit" disabled={loading}>
              {loading
                ? <span className="qr-spinner" />
                : 'Generar QR'
              }
            </button>
          </form>

          <div className="qr-divider" />

          {/* ── Result ── */}
          <div className="qr-result">
            {qrData ? (
              <>
                <div className="qr-image-wrap" key={qrKey}>
                  <img
                    className="qr-image"
                    src={qrData}
                    alt="Código QR generado"
                    width={Math.min(size, 260)}
                    height={Math.min(size, 260)}
                  />
                </div>
                <a
                  className="qr-download"
                  href={qrData}
                  download="codigo-qr.png"
                >
                  <IconDownload size={15} />
                  Descargar PNG
                </a>
              </>
            ) : (
              <div className="qr-placeholder">
                <IconScan size={38} />
                <span>Tu QR aparecerá aquí</span>
              </div>
            )}
          </div>

          <footer className="qr-footer">
            QR · PNG · {size}px — listo para compartir
          </footer>
        </div>
      </main>
    </>
  );
}