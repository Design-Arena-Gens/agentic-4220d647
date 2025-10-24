"use client";

import { useMemo, useState } from "react";

const PRESETS = [
  { label: "Mission Ops", value: 30, annotation: "Staggered demand" },
  { label: "Global Sync", value: 65, annotation: "Continuous inference" },
  { label: "Quantum Surge", value: 95, annotation: "Peak complexity" }
];

const formatNumber = (value: number) => value.toLocaleString(undefined, { maximumFractionDigits: 1 });

export function AdvantageSimulator() {
  const [load, setLoad] = useState(62);

  const metrics = useMemo(() => {
    const coherence = 72 + load * 0.22;
    const coverage = 64 + load * 0.28;
    const acceleration = 3.2 + load * 0.035;
    const energyOffset = 18 - load * 0.08;

    return {
      coherence: Math.min(coherence, 99.7),
      coverage: Math.min(coverage, 99.9),
      acceleration: Math.min(acceleration, 7.8),
      energyOffset: Math.max(energyOffset, 3.2)
    };
  }, [load]);

  return (
    <section className="simulator">
      <div className="simulator__header">
        <h3>Advantage Simulator</h3>
        <p>
          Dial the cognitive load to observe how Grok maintains coherence, coverage, and acceleration while bending the
          energy curve.
        </p>
      </div>

      <div className="simulator__control">
        <label htmlFor="advantage-load">Cognitive Load Index</label>
        <input
          id="advantage-load"
          type="range"
          min={0}
          max={100}
          step={1}
          value={load}
          onChange={(event) => setLoad(Number(event.target.value))}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={load}
        />
        <div className="simulator__scale" aria-hidden="true">
          <span>0</span>
          <span>25</span>
          <span>50</span>
          <span>75</span>
          <span>100</span>
        </div>
      </div>

      <div className="simulator__metrics" role="list">
        <div className="simulator__metric" role="listitem">
          <p className="simulator__metric-label">Signal Coherence</p>
          <p className="simulator__metric-value">{formatNumber(metrics.coherence)}%</p>
          <p className="simulator__metric-note">Fully consistent reasoning threads</p>
        </div>
        <div className="simulator__metric" role="listitem">
          <p className="simulator__metric-label">Coverage Delta</p>
          <p className="simulator__metric-value">{formatNumber(metrics.coverage)}%</p>
          <p className="simulator__metric-note">Breadth of situational awareness</p>
        </div>
        <div className="simulator__metric" role="listitem">
          <p className="simulator__metric-label">Acceleration Factor</p>
          <p className="simulator__metric-value">{formatNumber(metrics.acceleration)}×</p>
          <p className="simulator__metric-note">Relative to legacy orchestration</p>
        </div>
        <div className="simulator__metric" role="listitem">
          <p className="simulator__metric-label">Energy Offset</p>
          <p className="simulator__metric-value">{formatNumber(metrics.energyOffset)} pts</p>
          <p className="simulator__metric-note">Sustainability advantage index</p>
        </div>
      </div>

      <div className="simulator__presets" aria-label="Load presets">
        {PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            className={`simulator__preset ${load === preset.value ? "is-active" : ""}`.trim()}
            onClick={() => setLoad(preset.value)}
          >
            <span>{preset.label}</span>
            <small>{preset.annotation}</small>
          </button>
        ))}
      </div>
    </section>
  );
}
