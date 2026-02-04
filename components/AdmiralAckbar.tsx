import type { AckbarState } from "../types";

interface AdmiralAckbarProps {
  state: AckbarState;
}

const AdmiralAckbar = ({ state }: AdmiralAckbarProps) => {
  return (
    <div className={`ackbar-frame ackbar-${state}`}>
      <div className="ackbar-sprite" aria-label="Admiral Ackbar avatar" role="img">
        <span className="pixel p1" />
        <span className="pixel p2" />
        <span className="pixel p3" />
        <span className="pixel p4" />
        <span className="pixel p5" />
        <span className="pixel p6" />
        <span className="pixel p7" />
        <span className="pixel p8" />
        <span className="pixel p9" />
        <span className="pixel p10" />
        <span className="pixel p11" />
        <span className="pixel p12" />
        <span className="pixel p13" />
        <span className="pixel p14" />
        <span className="pixel p15" />
        <span className="pixel p16" />
      </div>
      <div className="ackbar-status">
        <span>State: {state}</span>
        <span className="ackbar-tag">Dry competence engaged</span>
      </div>
    </div>
  );
};

export default AdmiralAckbar;
