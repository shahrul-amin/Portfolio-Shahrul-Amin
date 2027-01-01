/** An empty place where the travelling object stops and takes a form. It belongs to the element it is put in. */
const CompanionSpot = ({ form, className = "" }) => (
  <div data-form={form} className={`companion-spot ${className}`} aria-hidden="true" />
);

export default CompanionSpot;
