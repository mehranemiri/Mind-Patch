import { useEffect, useRef, useState } from 'react';
import PatientAvatar from './PatientAvatar';
import ConditionIcon from './ConditionIcon';
import './SlotRow.css';

function SlotCell({ items, selectedIndex, spinning, delay, column, onAnimationEnd }) {
  const reelRef = useRef(null);
  const [displayIndex, setDisplayIndex] = useState(selectedIndex);

  useEffect(() => {
    if (!spinning) return;

    // Reset to top instantly, then animate
    const reel = reelRef.current;
    if (!reel) return;

    reel.style.transition = 'none';
    reel.style.transform = 'translateY(0)';

    const totalItems = items.length;
    const cellHeight = 120; // px per item
    // Spin several full rounds + land on selectedIndex
    const rounds = 3;
    const targetIndex = selectedIndex + rounds * totalItems;
    const finalY = -(targetIndex * cellHeight);

    // Start spinning after delay
    const startTimeout = setTimeout(() => {
      reel.style.transition = `transform ${1.2 + delay * 0.3}s cubic-bezier(0.17, 0.67, 0.21, 1.0)`;
      reel.style.transform = `translateY(${finalY}px)`;
      setDisplayIndex(selectedIndex);
    }, delay * 200 + 100);

    return () => clearTimeout(startTimeout);
  }, [spinning, selectedIndex, delay, items.length]);

  // Build a repeated list for spinning effect
  const repeatedItems = [...items, ...items, ...items, ...items, ...items];

  return (
    <div className="slot-cell" onTransitionEnd={delay === 2 ? onAnimationEnd : undefined}>
      <div className="slot-cell-mask">
        <div className="slot-reel" ref={reelRef}>
          {repeatedItems.map((item, i) => (
            <div key={i} className="slot-reel-item">
              {column === 0 && (
                <div className="slot-item-content">
                  <PatientAvatar patientId={item.id} size={72} />
                  <span className="slot-item-label">{item.label}</span>
                </div>
              )}
              {column === 1 && (
                <div className="slot-item-content">
                  <ConditionIcon iconId={item.icon} color={item.color} size={72} />
                  <span className="slot-item-label">{item.label}</span>
                </div>
              )}
              {column === 2 && (
                <div className="slot-item-content">
                  <ConditionIcon iconId={item.icon} color={item.color} size={72} />
                  <span className="slot-item-label">{item.label}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SlotRow({ rowIndex, patient, condition, monitorParam, spinning, onRowClick }) {
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (spinning) setAnimating(true);
  }, [spinning]);

  const handleAnimEnd = () => {
    setAnimating(false);
  };

  const rowClass = `slot-row ${rowIndex % 2 === 1 ? 'slot-row-dark' : 'slot-row-light'} ${animating ? 'spinning' : ''}`;

  return (
    <div className={rowClass} onClick={!animating && patient && condition && monitorParam ? onRowClick : undefined}
      style={{ cursor: patient && condition && monitorParam && !animating ? 'pointer' : 'default' }}>
      <div className="slot-cell-wrapper">
        <div className="slot-cell">
          <div className="slot-cell-mask">
            <div className="slot-cell-static">
              {patient ? (
                <div className={`slot-item-content ${spinning ? 'slot-spin-anim' : ''}`}
                  style={{ animationDelay: '0s' }}>
                  <PatientAvatar patientId={patient.id} size={72} />
                  <span className="slot-item-label">{patient.label}</span>
                </div>
              ) : (
                <div className="slot-item-empty" />
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="slot-cell-wrapper">
        <div className="slot-cell">
          <div className="slot-cell-mask">
            <div className="slot-cell-static">
              {condition ? (
                <div className={`slot-item-content ${spinning ? 'slot-spin-anim' : ''}`}
                  style={{ animationDelay: '0.15s' }}>
                  <ConditionIcon iconId={condition.icon} color={condition.color} size={72} />
                  <span className="slot-item-label">{condition.label}</span>
                </div>
              ) : (
                <div className="slot-item-empty" />
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="slot-cell-wrapper">
        <div className="slot-cell">
          <div className="slot-cell-mask">
            <div className="slot-cell-static">
              {monitorParam ? (
                <div className={`slot-item-content ${spinning ? 'slot-spin-anim' : ''}`}
                  style={{ animationDelay: '0.3s' }}>
                  <ConditionIcon iconId={monitorParam.icon} color={monitorParam.color} size={72} />
                  <span className="slot-item-label">{monitorParam.label}</span>
                </div>
              ) : (
                <div className="slot-item-empty" />
              )}
            </div>
          </div>
        </div>
      </div>

      {patient && condition && monitorParam && !animating && (
        <div className="row-hint">Tap to review →</div>
      )}
    </div>
  );
}
