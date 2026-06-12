"use client";

import { useState } from "react";
import { STOCK_MOCK, VENTAS_HOY, VENTAS_SEMANA } from "../../lib/mock-data";

export default function StockPage() {
  const [filtro, setFiltro] = useState<"todos" | "alerta">("todos");

  const items =
    filtro === "alerta"
      ? STOCK_MOCK.filter((i) => i.stockActual <= i.stockMinimo)
      : STOCK_MOCK;

  const alertas = STOCK_MOCK.filter((i) => i.stockActual <= i.stockMinimo).length;
  const totalVentasHoy = VENTAS_HOY.reduce((s, v) => s + v.ingresos, 0);
  const maxVenta = Math.max(...VENTAS_SEMANA.map((v) => v.ventas));

  function pct(item: (typeof STOCK_MOCK)[0]) {
    return Math.min(
      100,
      Math.round((item.stockActual / item.stockMaximo) * 100)
    );
  }

  function estado(item: (typeof STOCK_MOCK)[0]) {
    if (item.stockActual <= item.stockMinimo) return "critico";
    if (item.stockActual <= item.stockMinimo * 1.5) return "bajo";
    return "ok";
  }

  function diasRestantes(item: (typeof STOCK_MOCK)[0]) {
    return Math.floor(item.stockActual / item.consumoDiario);
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1>Stock en tiempo real</h1>
          <p className="page-sub">
            Sincronizado con Toteat · Actualizado hace 2 horas
          </p>
        </div>
        <div className="toteat-badge">
          <span className="sync-dot" /> Toteat conectado
        </div>
      </div>

      {/* MÉTRICAS */}
      <div className="metrics">
        <div className="metric-card">
          <p className="metric-label">Ingresos hoy</p>
          <p className="metric-val">
            ${(totalVentasHoy / 1000).toFixed(0)}k CLP
          </p>
        </div>
        <div className="metric-card">
          <p className="metric-label">Platos vendidos</p>
          <p className="metric-val">
            {VENTAS_HOY.reduce((s, v) => s + v.unidades, 0)}
          </p>
        </div>
        <div className={`metric-card ${alertas > 0 ? "metric-alerta" : ""}`}>
          <p className="metric-label">Alertas de stock</p>
          <p className="metric-val">{alertas}</p>
        </div>
        <div className="metric-card">
          <p className="metric-label">Insumos monitoreados</p>
          <p className="metric-val">{STOCK_MOCK.length}</p>
        </div>
      </div>

      <div className="two-col-layout">
        {/* STOCK TABLE */}
        <div className="section-card wide">
          <div className="section-head">
            <h2>Insumos</h2>
            <div className="filter-tabs">
              <button
                className={filtro === "todos" ? "active" : ""}
                onClick={() => setFiltro("todos")}
              >
                Todos
              </button>
              <button
                className={filtro === "alerta" ? "active" : ""}
                onClick={() => setFiltro("alerta")}
              >
                Con alerta {alertas > 0 && <span className="badge-red">{alertas}</span>}
              </button>
            </div>
          </div>
          <div className="stock-table">
            <div className="stock-header">
              <span>Insumo</span>
              <span>Stock actual</span>
              <span>Nivel</span>
              <span>Días restantes</span>
              <span>Estado</span>
            </div>
            {items.map((item) => {
              const e = estado(item);
              const dias = diasRestantes(item);
              return (
                <div key={item.id} className="stock-row">
                  <div>
                    <p className="stock-nombre">{item.nombre}</p>
                    <p className="stock-cat">{item.categoria}</p>
                  </div>
                  <div>
                    <p className="stock-qty">
                      {item.stockActual} {item.unidad}
                    </p>
                    <p className="stock-min">
                      mín. {item.stockMinimo} {item.unidad}
                    </p>
                  </div>
                  <div className="bar-col">
                    <div className="bar-track">
                      <div
                        className={`bar-fill bar-${e}`}
                        style={{ width: `${pct(item)}%` }}
                      />
                    </div>
                    <span className="bar-pct">{pct(item)}%</span>
                  </div>
                  <div>
                    <p className={`dias dias-${e}`}>{dias}d</p>
                  </div>
                  <div>
                    <span className={`estado-tag estado-${e}`}>
                      {e === "critico" ? "⚠ Crítico" : e === "bajo" ? "↓ Bajo" : "✓ OK"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* PANEL DERECHO */}
        <div className="right-col">
          {/* VENTAS SEMANA */}
          <div className="section-card">
            <div className="section-head">
              <h2>Ventas 7 días</h2>
            </div>
            <div className="bar-chart">
              {VENTAS_SEMANA.map((v) => (
                <div key={v.dia} className="bar-col-chart">
                  <div className="bar-chart-track">
                    <div
                      className={`bar-chart-fill ${v.dia === "Hoy" ? "bar-today" : ""}`}
                      style={{ height: `${Math.round((v.ventas / maxVenta) * 100)}%` }}
                    />
                  </div>
                  <p className="bar-dia">{v.dia}</p>
                </div>
              ))}
            </div>
          </div>

          {/* TOP PLATOS */}
          <div className="section-card">
            <div className="section-head">
              <h2>Top platos hoy</h2>
            </div>
            <div className="platos-list">
              {VENTAS_HOY.map((v, i) => (
                <div key={v.nombre} className="plato-row">
                  <span className="plato-rank">{i + 1}</span>
                  <span className="plato-nombre">{v.nombre}</span>
                  <span className="plato-uni">{v.unidades} un.</span>
                  <span className="plato-ing">
                    ${(v.ingresos / 1000).toFixed(0)}k
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
