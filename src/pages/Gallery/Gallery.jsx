import { useMemo, useState } from 'react';
import PageBanner from '../../components/layout/PageBanner';
import GalleryCard from '../../components/ui/GalleryCard';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { galleryCategories, galleryImages } from '../../data/gallery';
import './Gallery.css';

function Gallery() {
  useDocumentTitle('Photo Gallery');
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredImages = useMemo(
    () =>
      activeCategory === 'all'
        ? galleryImages
        : galleryImages.filter((image) => image.category === activeCategory),
    [activeCategory]
  );

  return (
    <>
      <PageBanner
        title="Photo Gallery"
        subtitle="A look at cadet life — drill, competitions, ceremonies, and service throughout the year."
      />

      <section className="section">
        <div className="container">
          <div className="filter-bar" role="tablist" aria-label="Filter gallery by category">
            {galleryCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === category.id}
                className={`filter-bar__btn${activeCategory === category.id ? ' filter-bar__btn--active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="photo-grid">
            {filteredImages.map((image, index) => (
              <GalleryCard key={image.id} image={image} delay={(index % 6) * 50} />
            ))}
          </div>

          {filteredImages.length === 0 && (
            <p className="photo-grid-empty">No photos in this category yet — check back soon.</p>
          )}
        </div>
      </section>
    </>
  );
}

export default Gallery;
