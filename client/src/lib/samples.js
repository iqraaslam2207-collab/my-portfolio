// Real screenshots of Iqra's live projects, shown until a project image is
// uploaded from the dashboard. Wondrazone is a private client project with no
// public site, so it returns null and the UI shows a private card instead.
import { assetUrl } from '../api';
import teqtronics from '../assets/projects/teqtronics.webp';
import daraz from '../assets/projects/daraz.webp';
import roamify from '../assets/projects/roamify.webp';
import canva from '../assets/projects/canva.webp';
import nestora from '../assets/projects/nestora.webp';
import amazon from '../assets/projects/amazon.webp';

const BY_TITLE = [
  [/teqtronics/i, teqtronics],
  [/daraz/i, daraz],
  [/roamify/i, roamify],
  [/canva/i, canva],
  [/nestora/i, nestora],
  [/amazon/i, amazon],
];

export function projectImage(project) {
  if (project?.image) return assetUrl(project.image);
  const t = project?.title || '';
  if (/wondrazone/i.test(t)) return null; // private client project
  const hit = BY_TITLE.find(([re]) => re.test(t));
  return hit ? hit[1] : null;
}
