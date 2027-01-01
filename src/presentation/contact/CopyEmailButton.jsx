/** Copies the email address and says whether it worked. */
import { EMAIL } from "../../content/profile.js";
import { useServices } from "../core/useServices.js";
import { useStore } from "../core/useStore.js";

const LABELS = { idle: "Copy email", copied: "Copied", failed: "Select and copy it" };

const CopyEmailButton = () => {
  const { clipboard } = useServices();
  const status = useStore(clipboard);

  return (
    <button type="button" className="btn" onClick={() => clipboard.copy(EMAIL)}>
      <span aria-live="polite">{LABELS[status]}</span>
    </button>
  );
};

export default CopyEmailButton;
