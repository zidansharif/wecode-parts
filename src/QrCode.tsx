import { useMemo } from 'react';
import qrcode from 'qrcode-generator';

export function QrCode({ value, size = 180 }: { value: string; size?: number }) {
  const svg = useMemo(() => {
    const qr = qrcode(0, 'M');
    qr.addData(value, 'Alphanumeric');
    qr.make();
    const n = qr.getModuleCount();
    const margin = 4;
    const total = n + margin * 2;
    let d = '';
    for (let r = 0; r < n; r++)
      for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += 'M' + (c + margin) + ' ' + (r + margin) + 'h1v1h-1z';
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + total + ' ' + total + '" shape-rendering="crispEdges">' +
      '<rect width="100%" height="100%" fill="#fff"/><path d="' + d + '" fill="#0b1033"/></svg>'
    );
  }, [value]);
  return (
    <img
      className="qr"
      data-testid="order-qr"
      data-value={value}
      width={size}
      height={size}
      alt={'QR code for order ' + value}
      src={'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)}
    />
  );
}
