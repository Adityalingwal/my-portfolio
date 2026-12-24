/**
 * Entry point. The page is plain HTML and CSS; script only adds the two behaviours below.
 */

import { initCopy } from './copy-email';
import { initGlide } from './glide';

document.querySelectorAll<HTMLElement>('.copy').forEach(initCopy);
document.querySelectorAll<HTMLElement>('.pill-group').forEach(initGlide);
