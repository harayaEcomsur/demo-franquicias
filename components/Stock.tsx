"use client";
import { useState, useEffect } from "react";

const INITIAL = [
  {id:1,name:"Harina 00",cat:"Secos",unit:"kg",qty:2,min:10,max:20,status:"critical"},
  {id:2,name:"Tomate triturado",cat:"Conservas",unit:"kg",qty:4,min:8,max:15,status:"low"},
  {id:3,name:"Aceite de oliva",cat:"Secos",unit:"lt",qty:1.5,min:5,max:10,status:"critical"},
  {id:4,name:"Levadura seca",cat:"Secos",unit:"g",qty:180,min:100,max:300,status:"ok"},
  {id:5,name:"Queso mozzarella",cat:"Lácteos",unit:"kg",qty:8,min:6,max:15,status:"ok"},
  {id:6,name:"Sal",cat:"Secos",unit:"kg",qty:3,min:2,max:5,status:"ok"},
  {id:7,name:"Orégano",cat:"Especias",unit:"g",qty:320,min:200,max:500,status:"ok"},
  {id:8,name:"Jamón serrano",cat:"Carnes",unit:"kg",qty:2.5,min:3,max:8,status:"low"},
  {id:9,name:"Carne molida",cat:"Carnes",unit:"kg",qty:5,min:4,max:12,status:"ok"},
  {id:10,name:"Albahaca fresca",cat:"Frescos",unit:"atados",qty:3,min:5,max:10,status:"low"},
];

export default function Stock({ onOrder }: { onOrder:(item:string)=>void }) {
  const [items, setItems] = useState(INITIAL);
  const [syncing, setSyncing] = useState(false);
  const [lastSync, setLastSync] = useState("hace 3 minutos");
  const [filter, setFilter] = useState("todos");

  function sync() {
    setSyncing(true);
    setTimeout(() => {
      setItems(prev => prev.map(i => ({
        ...i,
        qty: Math.max(0, i.qty - (Math.random() > 0.5 ? Math.round(Math.random()*2) : 0)),
        status: i.qty <= i.min * 0.4 ? "critical" : i.qty <= i.min ? "low" : "ok"
      })));
      setSyncing(false);
      setLastSync("ahora mismo");
      setTimeout(()=>setLastSync("hace 1 minuto"),60000);
    }, 1800);
  }

  const cats = ["todos", ...Array.from(new Set(INITIAL.map(i=>i.cat)))];
  const filtered = filter === "todos" ? items : items.filter(i=>i.cat===filter);
  const alerts = items.filter(i=>i.status!=="ok").length;

  return (
    <div>
      <div className="page-header" style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between"}}>
        <div><h1>Stock en tiempo real</h1><p>Calculado automáticamente desde las ventas de Toteat</p></div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <span style={{fontSize:12,color:"var(--mid)"}}>Actualizado {lastSync}</span>
        </div>
      </div>

      <div className="sync-bar">
        <i className="ti ti-brand-tiktok" aria-hidden="true" style={{color:"var(--blue)"}}/>
        <div>
          <strong>Toteat conectado</strong> — cada venta descuenta insumos automáticamente según la receta del plato.
          {alerts > 0 && <span style={{marginLeft:8,color:"var(--red)",fontWeight:600}}>{alerts} insumos bajo mínimo</span>}
        </div>
        <button onClick={sync} disabled={syncing}>
          <i className={`ti ti-refresh${syncing?" spinning":""}`} aria-hidden="true"/>
          {syncing ? "Sincronizando…" : "Sincronizar ahora"}
        </button>
      </div>

      <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
        {cats.map(c=>(
          <button key={c} className={`btn btn-sm${filter===c?" btn-primary":""}`} onClick={()=>setFilter(c)}>
            {c.charAt(0).toUpperCase()+c.slice(1)}
          </button>
        ))}
      </div>

      <div className="stock-grid">
        {filtered.map(item => {
          const pct = Math.min(100, Math.round((item.qty / item.max) * 100));
          const color = item.status==="critical"?"var(--red)":item.status==="low"?"var(--amber-mid)":"var(--accent-mid)";
          const barClass = item.status==="critical"?"bar-red":item.status==="low"?"bar-amber":"bar-green";
          return (
            <div key={item.id} className="stock-card" style={{borderColor:item.status!=="ok"?color:"var(--border)",borderWidth:item.status!=="ok"?1.5:1}}>
              <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:2}}>
                <h4>{item.name}</h4>
                {item.status!=="ok" && (
                  <i className="ti ti-alert-triangle" style={{color,fontSize:15,flexShrink:0,marginTop:1}} aria-hidden="true"/>
                )}
              </div>
              <p className="cat">{item.cat}</p>
              <div className="qty" style={{color}}>{item.qty} <span style={{fontSize:14,color:"var(--mid)"}}>{item.unit}</span></div>
              <p className="min">Mínimo: {item.min} {item.unit}</p>
              <div className="progress" style={{marginBottom:12}}>
                <div className={`progress-bar ${barClass}`} style={{width:`${pct}%`}}/>
              </div>
              {item.status!=="ok" ? (
                <button className="btn btn-sm btn-accent" style={{width:"100%",justifyContent:"center"}} onClick={()=>onOrder(item.name)}>
                  <i className="ti ti-shopping-cart" aria-hidden="true"/> Generar pedido
                </button>
              ) : (
                <span className="badge badge-green" style={{fontSize:11}}>✓ Stock OK</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
