import { useEffect, useRef, useState } from 'react';
import { CONTACT, formatPrice } from '../data';
import { STATUS_CLASS, formatDate, lookupOrder, normalizeOrderNumber, timelineSteps } from '../orders';
import type { LookupResult } from '../orders';
import { go } from '../router';

interface DetectedBarcode {
  rawValue: string;
}
interface BarcodeDetectorLike {
  detect(source: CanvasImageSource): Promise<DetectedBarcode[]>;
}
type BarcodeDetectorCtor = {
  new (opts?: { formats?: string[] }): BarcodeDetectorLike;
  getSupportedFormats?: () => Promise<string[]>;
};

const getDetector = (): BarcodeDetectorCtor | null => {
  const w = window as unknown as { BarcodeDetector?: BarcodeDetectorCtor };
  return typeof w.BarcodeDetector === 'function' ? w.BarcodeDetector : null;
};

function Scanner({ onResult }: { onResult: (text: string) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [msg, setMsg] = useState<string>('');
  const [active, setActive] = useState(false);
  const stopRef = useRef<() => void>(() => {});

  useEffect(() => () => stopRef.current(), []);

  const start = async () => {
    setMsg('');
    const Detector = getDetector();
    if (!Detector) {
      setMsg("QR scanning isn't supported in this browser. Please type your order number above, or try Chrome on Android or Safari on iPhone.");
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMsg('This browser cannot open the camera. Please type your order number above.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      const video = videoRef.current!;
      video.srcObject = stream;
      await video.play();
      setActive(true);
      const detector = new Detector({ formats: ['qr_code'] });
      let stopped = false;
      let timer = 0;
      stopRef.current = () => {
        stopped = true;
        window.clearTimeout(timer);
        stream.getTracks().forEach((t) => t.stop());
        setActive(false);
      };
      const tick = async () => {
        if (stopped) return;
        try {
          const codes = await detector.detect(video);
          const hit = codes.map((c) => c.rawValue).find((v) => normalizeOrderNumber(v));
          if (hit) {
            stopRef.current();
            onResult(hit);
            return;
          }
          if (codes.length) setMsg('That QR code is not a WeCode Parts order. Try the QR code on your order confirmation.');
        } catch {
          /* frame not ready */
        }
        timer = window.setTimeout(tick, 250);
      };
      tick();
    } catch (e) {
      const name = (e as { name?: string })?.name;
      setMsg(
        name === 'NotAllowedError'
          ? 'Camera access was denied. Allow the camera for this site, or type your order number above.'
          : 'Could not open the camera. Please type your order number above.',
      );
      setActive(false);
    }
  };

  const supported = !!getDetector();

  return (
    <div className="scanner">
      <div className="scan-or"><span>or</span></div>
      {!active ? (
        <button type="button" className="btn big ghost dark block" id="scan-qr" onClick={start}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 7V4h3M21 7V4h-3M3 17v3h3M21 17v3h-3M3 12h18" /></svg>
          Scan QR
        </button>
      ) : (
        <button type="button" className="btn ghost dark block" onClick={() => stopRef.current()}>Stop camera</button>
      )}
      <video ref={videoRef} className={'scan-video' + (active ? ' on' : '')} playsInline muted />
      {active && <p className="muted small center">Point the camera at the QR code on your order confirmation.</p>}
      {!supported && !msg && <p className="muted small center">QR scanning needs a browser with QR detection. You can always type your order number.</p>}
      {msg && <p className="scan-msg" role="status">{msg}</p>}
    </div>
  );
}

function Result({ r }: { r: LookupResult }) {
  const steps = timelineSteps(r.status);
  return (
    <div className="panel lookup-result" data-testid="lookup-result">
      <div className="lookup-head">
        <div>
          <span className="muted small">Order number</span>
          <h2 data-testid="lookup-number">{r.number}</h2>
        </div>
        <span className={'status-badge ' + STATUS_CLASS[r.status]} data-testid="lookup-status">{r.status}</span>
      </div>
      <ol className={'timeline' + (r.status === 'Cancelled' ? ' cancelled' : '')} aria-label="Order progress">
        {steps.map((s) => (
          <li key={s.label} className={s.state}>
            <span className="dot" aria-hidden="true">{s.state === 'done' ? '\u2713' : ''}</span>
            <span className="tl-label">{s.label}</span>
          </li>
        ))}
      </ol>
      {r.date && (
        <p className="small"><b>Date:</b> {formatDate(r.date)}</p>
      )}
      {r.items && r.items.length > 0 && (
        <>
          <h4>Items</h4>
          <table className="order-table">
            <tbody>
              {r.items.map((l, i) => (
                <tr key={i}>
                  <td>{l.qty} x {l.name}</td>
                  {l.price > 0 && <td className="r">{formatPrice(l.qty * l.price)}</td>}
                </tr>
              ))}
              {typeof r.total === 'number' && (
                <tr className="total"><td>Total (sample prices)</td><td className="r">{formatPrice(r.total)}</td></tr>
              )}
            </tbody>
          </table>
        </>
      )}
      {r.note && (
        <div className="note-box"><b>Note from Zidan:</b> {r.note}</div>
      )}
      <p className="muted small">
        {r.source === 'orders.json' ? 'Status updated by Zidan.' : 'Saved on this device. Zidan updates the status after he receives your pre-order.'}
      </p>
    </div>
  );
}

function NotFound({ number }: { number: string | null }) {
  const text = "We couldn't find that order. Check the number or contact Zidan";
  const q = number ? ' ' + number : '';
  return (
    <div className="panel not-found" data-testid="lookup-notfound">
      <h3>{text}</h3>
      <div className="send-row">
        <a className="btn" href={'mailto:' + CONTACT.email + '?subject=' + encodeURIComponent('Order status' + (q ? ' for order' + q : ''))}>Email Zidan</a>
        <a className="btn wa" href={'https://wa.me/' + CONTACT.whatsapp + '?text=' + encodeURIComponent('Hi Zidan, I would like to check the status of my WeCode Parts order' + q + '.')} target="_blank" rel="noreferrer">WhatsApp Zidan</a>
      </div>
      <p className="muted small">{CONTACT.email} &middot; {CONTACT.phone}</p>
    </div>
  );
}

export function Scan({ initial }: { initial?: string }) {
  const [value, setValue] = useState(initial || '');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<LookupResult | null>(null);
  const [missing, setMissing] = useState<{ number: string | null } | null>(null);

  const run = async (input: string) => {
    setBusy(true);
    const { number, result: r } = await lookupOrder(input);
    setBusy(false);
    setResult(r);
    setMissing(r ? null : { number });
    if (number) {
      setValue(number);
      window.history.replaceState(null, '', '#/scan/' + number);
    }
  };

  useEffect(() => {
    if (initial) {
      setValue(initial);
      run(initial);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initial]);

  return (
    <div className="wrap section narrow">
      <h1 className="page-title">Order status</h1>
      <p className="muted">Enter your order number (for example WCP-12345) or scan the QR code on your order confirmation.</p>
      <form
        className="panel lookup-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (!value.trim()) return;
          if (!normalizeOrderNumber(value)) {
            setResult(null);
            setMissing({ number: null });
            return;
          }
          go('/scan/' + (normalizeOrderNumber(value) as string));
          run(value);
        }}
      >
        <label className="field">
          <span>Order number</span>
          <div className="lookup-row">
            <input
              id="order-input"
              type="text"
              inputMode="text"
              autoComplete="off"
              autoCapitalize="characters"
              placeholder="WCP-12345"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
            <button type="submit" className="btn big" id="lookup-btn" disabled={busy}>{busy ? 'Checking...' : 'Check status'}</button>
          </div>
        </label>
        <Scanner
          onResult={(text) => {
            const n = normalizeOrderNumber(text);
            if (n) {
              setValue(n);
              run(n);
            }
          }}
        />
      </form>
      {result && <Result r={result} />}
      {missing && <NotFound number={missing.number} />}
    </div>
  );
}
