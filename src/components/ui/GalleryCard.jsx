import { Camera } from 'lucide-react';
import Reveal from './Reveal';
import PlaceholderImage from './PlaceholderImage';
import './GalleryCard.css';

// Single tile in the responsive photo gallery grid.
function GalleryCard({ image, delay = 0 }) {
  const { label, caption, colorway } = image;

  return (
    <Reveal as="figure" className="gallery-card" delay={delay}>
      <PlaceholderImage label={label} icon={Camera} colorway={colorway} ratio="1 / 1" />
      <figcaption className="gallery-card__caption">{caption}</figcaption>
    </Reveal>
  );
}

export default GalleryCard;
