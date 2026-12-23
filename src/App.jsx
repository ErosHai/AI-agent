import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const [num, setNum] = useState(0)

  function updateCount(amount) {
    setCount((currentCount) => Math.max(0, currentCount + amount));
  }

  function clickHandel(num) {
    setNum(num + 1)
  }

  return (
    <main className="page">
      <header className="intro">
        <span className="eyebrow">YOUR REACT PLAYGROUND</span>
        <h1>React 练习场</h1>
        <p>从一个小小的计数器开始，动手熟悉 React 状态与事件。</p>
      </header>

      <section className="card" aria-labelledby="counter-title">
        <div className="card-heading">
          <div>
            <span className="label">练习 01</span>
            <h2 id="counter-title">状态计数器</h2>
          </div>
          <span className="sparkle" aria-hidden="true">✳</span>
        </div>

        <output className="count" aria-live="polite">{count}</output>

        <div className="controls" aria-label="计数器操作">
          <button className="button button-secondary" onClick={() => updateCount(-step)}>
            − <span className="sr-only">减少</span>
          </button>
          <button className="button button-primary" onClick={() => updateCount(step)}>
            + <span className="sr-only">增加</span>
          </button>
          <button className="button button-reset" onClick={() => setCount(0)}>
            重置
          </button>
        </div>

        <label className="step-control">
          <span>每次变化</span>
          <select value={step} onChange={(event) => setStep(Number(event.target.value))}>
            <option value={1}>1</option>
            <option value={2}>2</option>
            <option value={5}>5</option>
          </select>
        </label>

        <button className="button" onClick={clickHandel}>
          点击
        </button>
        <output className='count'>{`${num} 次`}</output>
      </section>

      <footer>试着调整步长、增加计数，或在 <code>src/App.jsx</code> 里继续改造。</footer>
    </main>
  );
}
