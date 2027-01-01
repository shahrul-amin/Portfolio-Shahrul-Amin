/** A place kept free for a 3D object. Without 3D it shows a still picture of that object. */
const Spot = ({ still, className = "", ...rest }) => (
  <div className={`spot ${className}`} aria-hidden="true" {...rest}>
    <img src={`/images/forms/${still}.webp`} alt="" loading="lazy" draggable={false} />
  </div>
);

export default Spot;
