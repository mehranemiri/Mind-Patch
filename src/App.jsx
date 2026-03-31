import { useState, useCallback } from 'react';
import { patients, conditions, monitorParams } from './data/gameData';
import SlotRow from './components/SlotRow';
import { SingleRowModal } from './components/ResultModal';
import './App.css';

function randomPick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const COLUMN_HEADERS = ['Patient', 'Condition', 'Monitor Setting'];

const initialRows = [
  { patient: null, condition: null, monitorParam: null },
  { patient: null, condition: null, monitorParam: null },
  { patient: null, condition: null, monitorParam: null },
];

export default function App() {
  const [rows, setRows] = useState(initialRows);
  const [spinning, setSpinning] = useState(false);
  const [modalRow, setModalRow] = useState(null);
  const [spinCount, setSpinCount] = useState(0);

  const handleSpin = useCallback(() => {
    if (spinning) return;
    setSpinning(true);
    setModalRow(null);

    const newRows = [
      { patient: randomPick(patients), condition: randomPick(conditions), monitorParam: randomPick(monitorParams) },
      { patient: randomPick(patients), condition: randomPick(conditions), monitorParam: randomPick(monitorParams) },
      { patient: randomPick(patients), condition: randomPick(conditions), monitorParam: randomPick(monitorParams) },
    ];

    setTimeout(() => {
      setRows(newRows);
    }, 100);

    setTimeout(() => {
      setSpinning(false);
      setSpinCount(c => c + 1);
    }, 2000);
  }, [spinning]);

  const handleRowClick = (rowIndex) => {
    const row = rows[rowIndex];
    if (row.patient && row.condition && row.monitorParam) {
      setModalRow(row);
    }
  };

  return (
    <div className="app-scene">
      <div className="grass-bg" />

      <div className="tablet-frame">
        {/* Column headers */}
        <div className="col-headers">
          {COLUMN_HEADERS.map((h, i) => (
            <div key={i} className="col-header">{h}</div>
          ))}
          <div className="col-header-side" />
        </div>

        <div className="game-body">
          {/* Slot grid */}
          <div className="slot-grid">
            {rows.map((row, i) => (
              <SlotRow
                key={i}
                rowIndex={i}
                patient={row.patient}
                condition={row.condition}
                monitorParam={row.monitorParam}
                spinning={spinning}
                onRowClick={() => handleRowClick(i)}
              />
            ))}
          </div>

          {/* Side panel */}
          <div className="side-panel">
            <div className="side-panel-inner">
              {spinCount > 0 && (
                <div className="spin-counter">
                  <div className="spin-label">Round</div>
                  <div className="spin-number">{spinCount}</div>
                </div>
              )}
              <div className="side-hint">
                {spinning
                  ? 'Spinning...'
                  : spinCount === 0
                    ? 'Press Start to begin!'
                    : 'Tap any row to review monitor settings'}
              </div>
              <button
                className={`start-button ${spinning ? 'start-button-spinning' : ''}`}
                onClick={handleSpin}
                disabled={spinning}
              >
                {spinning ? '…' : 'Start'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {modalRow && (
        <SingleRowModal
          patient={modalRow.patient}
          condition={modalRow.condition}
          monitorParam={modalRow.monitorParam}
          onClose={() => setModalRow(null)}
        />
      )}
    </div>
  );
}
