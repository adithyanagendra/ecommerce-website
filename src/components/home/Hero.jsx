import { FiArrowRight, FiStar } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { FREE_SHIPPING_THRESHOLD } from '../../constants';
import { formatPrice } from '../../utils/format';
import { getFinalPrice } from '../../utils/pricing';
import './Hero.css';

const SHOWCASE_SIZE = 3;

export default function Hero({ featured, isLoading }) {
  const showShowcase = isLoading || featured.length > 0;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow">
            <FiStar aria-hidden="true" />
            Top-rated picks at fair prices
          </p>
          <h1 id="hero-title" className="hero__title">
            Everyday essentials, <span className="hero__highlight">delivered with care</span>
          </h1>
          <p className="hero__text">
            Shop beauty, tech, fashion and home favourites from trusted brands, with free shipping
            on orders over {formatPrice(FREE_SHIPPING_THRESHOLD, { whole: true })}.
          </p>
          <div className="hero__actions">
            <Link to="/shop" className="button button--primary button--lg">
              Shop now
              <FiArrowRight aria-hidden="true" />
            </Link>
            <Link to="/shop?sort=discount" className="button button--secondary button--lg">
              View deals
            </Link>
          </div>
        </div>

        {showShowcase && (
          <div className="hero__showcase">
            {isLoading
              ? Array.from({ length: SHOWCASE_SIZE }, (_, index) => (
                  <span key={index} className="skeleton hero__slot" aria-hidden="true" />
                ))
              : featured.slice(0, SHOWCASE_SIZE).map((product) => (
                  <Link
                    key={product.id}
                    to={`/products/${product.id}`}
                    className="hero__slot hero__card"
                  >
                    <img src={product.thumbnail} alt="" className="hero__card-image" />
                    <span className="hero__card-body">
                      <span className="hero__card-title">{product.title}</span>
                      <span className="hero__card-price">
                        {formatPrice(getFinalPrice(product))}
                      </span>
                    </span>
                  </Link>
                ))}
          </div>
        )}
      </div>
    </section>
  );
}
