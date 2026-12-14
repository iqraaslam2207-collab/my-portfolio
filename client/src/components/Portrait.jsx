import { assetUrl } from '../api';
import samplePortrait from '../assets/portrait-sample.webp';

// Sample AI portrait (black niqab, rose blazer) shown until a real photo is
// uploaded (Dashboard -> Profile). Arch-framed with a rose border.
export const portraitSrc = (photo) => (photo ? assetUrl(photo) : samplePortrait);

export default function Portrait({ photo, name = '', className = '' }) {
  return (
    <div className={`r-arch-wrap ${className}`}>
      <div className="r-arch" data-slot>
        <img src={portraitSrc(photo)} alt={name} draggable="false" />
      </div>
    </div>
  );
}
