/** The two people in the street drawing. */
import { INK, TAXI } from "./palette.js";

const People = () => (
  <>
    <circle cx="534" cy="286" r="15" fill={INK} />
    <path d="M516 308 H552 V364 H516 Z" fill={TAXI} />
    <path d="M518 364 H532 V410 H518 Z M537 364 H551 V410 H537 Z" fill={INK} />
    <circle cx="642" cy="302" r="14" fill={INK} />
    <path d="M642 322 L664 378 H620 Z" fill={INK} />
    <path d="M630 378 H639 V410 H630 Z M646 378 H655 V410 H646 Z" fill={INK} />
    <rect x="660" y="352" width="20" height="22" fill={TAXI} />
  </>
);

export default People;
