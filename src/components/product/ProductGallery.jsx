import { useState } from 'react';
import './ProductGallery.css';

export default function ProductGallery({ images, title }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="gallery">
      <div className="gallery__main">
        <img
          className="gallery__image"
          src={images[activeIndex]}
          alt={images.length > 1 ? `${title}, image ${activeIndex + 1} of ${images.length}` : title}
          width="600"
          height="600"
        />
      </div>

      {images.length > 1 && (
        <ul className="gallery__thumbs" aria-label="Product images">
          {images.map((image, index) => (
            <li key={image}>
              <button
                type="button"
                className={`gallery__thumb${index === activeIndex ? ' gallery__thumb--active' : ''}`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show image ${index + 1} of ${images.length}`}
                aria-current={index === activeIndex}
              >
                <img src={image} alt="" width="72" height="72" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
