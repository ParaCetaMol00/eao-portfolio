import { useState } from 'react';
import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import '../styles/calculator.css';

const OPS = ['+', '-', '×', '÷'];

// Small expression evaluator (replaces eval): handles + - × ÷ and a leading minus.
function evaluate(expr) {
  const tokens = expr.match(/\d*\.?\d+|[+\-×÷]/g) || [];
  let i = 0;

  const factor = () => {
    if (tokens[i] === '-') { i += 1; return -factor(); }
    if (tokens[i] === '+') { i += 1; return factor(); }
    const n = parseFloat(tokens[i++]);
    if (Number.isNaN(n)) throw new Error('Invalid expression');
    return n;
  };
  const term = () => {
    let v = factor();
    while (tokens[i] === '×' || tokens[i] === '÷') {
      const op = tokens[i++];
      const r = factor();
      v = op === '×' ? v * r : v / r;
    }
    return v;
  };
  const expression = () => {
    let v = term();
    while (tokens[i] === '+' || tokens[i] === '-') {
      const op = tokens[i++];
      const r = term();
      v = op === '+' ? v + r : v - r;
    }
    return v;
  };

  const result = expression();
  if (i < tokens.length) throw new Error('Invalid expression');
  return result;
}

const format = (n) => {
  if (!Number.isFinite(n)) throw new Error('Math error');
  return String(parseFloat(n.toFixed(10)));
};

export default function Calculator() {
  useDocumentTitle('Responsive Windows Calculator');

  const [screen, setScreen] = useState('0');
  const [fresh, setFresh] = useState(false); // next digit replaces the screen (after a result)
  const [history, setHistory] = useState([]);
  const [memory, setMemory] = useState(null);
  const [panel, setPanel] = useState('history'); // 'history' | 'memory'
  const [showPanel, setShowPanel] = useState(true);

  const isError = screen === 'Error';
  const clean = () => (OPS.includes(screen.slice(-1)) ? screen.slice(0, -1) : screen);
  const current = () => evaluate(clean());

  const digit = (d) => {
    setScreen((s) => (s === '0' || s === 'Error' || fresh ? d : s + d));
    setFresh(false);
  };

  const operator = (op) => {
    const base = isError ? '0' : screen;
    setScreen(OPS.includes(base.slice(-1)) ? base.slice(0, -1) + op : base + op);
    setFresh(false);
  };

  const dot = () => {
    if (fresh || isError) { setScreen('0.'); setFresh(false); return; }
    const lastNumber = screen.split(/[+\-×÷]/).pop();
    if (lastNumber.includes('.')) return;
    setScreen(OPS.includes(screen.slice(-1)) ? screen + '0.' : screen + '.');
  };

  const backspace = () => setScreen((s) => (s === 'Error' ? '0' : s.slice(0, -1) || '0'));
  const clear = () => { setScreen('0'); setFresh(false); };

  const equals = () => {
    try {
      const result = format(current());
      setHistory((h) => [{ expr: clean(), result }, ...h]);
      setScreen(result);
    } catch {
      setScreen('Error');
    }
    setFresh(true);
  };

  const unary = (fn) => () => {
    try { setScreen(format(fn(current()))); } catch { setScreen('Error'); }
    setFresh(true);
  };

  const memoryOp = (op) => () => {
    if (op === 'MC') return setMemory(null);
    if (op === 'MR') { if (memory !== null) { setScreen(String(memory)); setFresh(true); } return; }
    try {
      const value = current();
      if (op === 'MS') setMemory(value);
      if (op === 'M+') setMemory((m) => (m ?? 0) + value);
      if (op === 'M−') setMemory((m) => (m ?? 0) - value);
    } catch { /* ignore invalid expression */ }
  };

  const keys = [
    { label: '%', onClick: unary((n) => n / 100) },
    { label: 'CE', onClick: clear },
    { label: 'C', onClick: clear },
    { label: <i className="fa-solid fa-delete-left"></i>, onClick: backspace, aria: 'Backspace' },

    { label: '1/x', onClick: unary((n) => 1 / n) },
    { label: 'x²', onClick: unary((n) => n * n) },
    { label: '√x', onClick: unary((n) => Math.sqrt(n)) },
    { label: '÷', onClick: () => operator('÷') },

    ...['7', '8', '9'].map((d) => ({ label: d, onClick: () => digit(d), num: true })),
    { label: '×', onClick: () => operator('×') },

    ...['4', '5', '6'].map((d) => ({ label: d, onClick: () => digit(d), num: true })),
    { label: '-', onClick: () => operator('-') },

    ...['1', '2', '3'].map((d) => ({ label: d, onClick: () => digit(d), num: true })),
    { label: '+', onClick: () => operator('+') },

    { label: '+/-', onClick: unary((n) => -n) },
    { label: '0', onClick: () => digit('0'), num: true },
    { label: '.', onClick: dot },
    { label: '=', onClick: equals, equals: true },
  ];

  const memoryKeys = [
    { op: 'MC', disabled: memory === null },
    { op: 'MR', disabled: memory === null },
    { op: 'M+', title: 'Memory add' },
    { op: 'M−', title: 'Memory subtract' },
    { op: 'MS', title: 'Memory store' },
  ];

  return (
    <div className="calc-page">
      <Link to="/projects/js-mini" className="calc-back">← Back to JS Mini Projects</Link>

      <div className="calc-layout">
        <div className="calc-wrapper">
          <div className="calc-info">
            <div className="calc-info-left">
              <i className="fa-solid fa-bars"></i>
              <h2>Standard</h2>
            </div>
            <button type="button" className="calc-icon-btn" onClick={() => setShowPanel((v) => !v)} aria-label="Toggle history">
              <i className="fa-solid fa-clock-rotate-left"></i>
            </button>
          </div>

          <div className="calc-display" aria-live="polite">{screen}</div>

          <div className="calc-memory">
            {memoryKeys.map((m) => (
              <button type="button" key={m.op} disabled={m.disabled} title={m.title} onClick={memoryOp(m.op)}>{m.op}</button>
            ))}
          </div>

          <div className="calc-buttons">
            {keys.map((k, i) => (
              <button
                type="button"
                key={i}
                aria-label={k.aria}
                className={`calc-key${k.num ? ' num' : ''}${k.equals ? ' equals' : ''}`}
                onClick={k.onClick}
              >
                {k.label}
              </button>
            ))}
          </div>
        </div>

        {showPanel && (
          <div className="calc-history">
            <div className="calc-tabs">
              <button type="button" className={panel === 'history' ? 'active' : ''} onClick={() => setPanel('history')}>History</button>
              <button type="button" className={panel === 'memory' ? 'active' : ''} onClick={() => setPanel('memory')}>Memory</button>
            </div>
            {panel === 'history' ? (
              history.length === 0 ? (
                <p className="calc-empty">There's no history yet</p>
              ) : (
                <ul className="calc-history-list">
                  {history.map((h, i) => (
                    <li key={i}><span>{h.expr} =</span><strong>{h.result}</strong></li>
                  ))}
                </ul>
              )
            ) : (
              <p className="calc-empty">{memory === null ? "There's nothing saved in memory" : String(memory)}</p>
            )}
          </div>
        )}
      </div>

      <div className="calc-marquee"><h1>Designed by ParaCetaMol</h1></div>
    </div>
  );
}
