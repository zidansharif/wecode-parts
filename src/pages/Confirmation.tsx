import { formatPrice } from '../data';
import { loadOrder, mailtoHref, whatsappHref } from '../store';
import { PreOrderNotice } from './Checkout';
import { QrCode } from '../QrCode';

export function Confirmation({ number }: { number: string }) {
  const order = loadOrder(number);
  if (!order) {
    return (
      <div className="wrap section center">
        <h1>Order {number}</h1>
        <p className="muted">We could not find this order on this device. Orders are only stored in the browser where they were placed.</p>
        <a className="btn big" href="#/shop">Back to the shop</a>
      </div>
    );
  }
  return (
    <div className="wrap section narrow">
      <div className="confirm-head">
        <div className="check" aria-hidden="true">&#10003;</div>
        <h1>Pre-order received</h1>
        <p className="order-no">Order number <b data-testid="order-number">{order.number}</b></p>
        <p className="muted">Thank you, {order.customer.name}. Your pre-order is saved on this device.</p>
      </div>
      <div className="panel qr-panel">
        <QrCode value={order.number} size={180} />
        <div>
          <h3>Your order QR code</h3>
          <p className="muted small">Save a screenshot of this QR code. Later, tap <b>Scan</b> in the top bar and scan it (or type <b>{order.number}</b>) to check your order status.</p>
          <a className="btn ghost dark" href={'#/scan/' + order.number}>Check order status</a>
        </div>
      </div>
      <PreOrderNotice />
      <div className="panel">
        <h3>Next step: send it to Zidan</h3>
        <p className="muted small">Tap one of the buttons to send the order summary. Zidan will confirm by email or WhatsApp and arrange payment after confirmation.</p>
        <div className="send-row">
          <a className="btn big" id="confirm-email" href={mailtoHref(order)}>Email order to Zidan</a>
          <a className="btn big wa" id="confirm-whatsapp" href={whatsappHref(order)} target="_blank" rel="noreferrer">Send on WhatsApp</a>
        </div>
      </div>
      <div className="panel">
        <h3>Order summary</h3>
        <table className="order-table">
          <tbody>
            {order.lines.map((l) => (
              <tr key={l.id}>
                <td>{l.qty} x {l.name}</td>
                <td className="r">{formatPrice(l.qty * l.price)}</td>
              </tr>
            ))}
            <tr className="total"><td>Subtotal (sample prices)</td><td className="r">{formatPrice(order.subtotal)}</td></tr>
          </tbody>
        </table>
        <h4>Details</h4>
        <p className="small">
          {order.customer.name}<br />
          {order.customer.email} &middot; {order.customer.phone}<br />
          {order.customer.address}
          {order.customer.notes && (<><br />Notes: {order.customer.notes}</>)}
        </p>
      </div>
      <p className="center"><a className="btn ghost dark" href="#/shop">Continue shopping</a></p>
    </div>
  );
}
