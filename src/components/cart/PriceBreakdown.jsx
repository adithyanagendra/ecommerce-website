import { TAX_RATE } from '../../constants';
import { formatPrice, pluralize } from '../../utils/format';
import './PriceBreakdown.css';

export default function PriceBreakdown({ totals }) {
  return (
    <div className="breakdown">
      <dl className="breakdown__list">
        <div className="breakdown__row">
          <dt>Subtotal ({pluralize(totals.itemCount, 'item')})</dt>
          <dd>{formatPrice(totals.subtotal)}</dd>
        </div>
        <div className="breakdown__row">
          <dt>Shipping</dt>
          <dd>{totals.shipping === 0 ? 'Free' : formatPrice(totals.shipping)}</dd>
        </div>
        <div className="breakdown__row">
          <dt>Estimated tax ({Math.round(TAX_RATE * 100)}%)</dt>
          <dd>{formatPrice(totals.tax)}</dd>
        </div>
        <div className="breakdown__row breakdown__row--total">
          <dt>Total</dt>
          <dd>{formatPrice(totals.total)}</dd>
        </div>
      </dl>
      {totals.savings > 0 && (
        <p className="breakdown__savings">
          You save {formatPrice(totals.savings)} with today&apos;s discounts
        </p>
      )}
    </div>
  );
}
