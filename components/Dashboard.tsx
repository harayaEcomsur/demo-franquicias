"use client";
import { useState } from "react";
const VENTAS = [42,38,55,61,48,70,65];
const DIAS = ["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"];
export default function Dashboard({ onNavigate }: { onNavigate: (v:string)=>void }) {
  const [period, setPeriod] = useState("semana");
  const max = Math.max(...VENTAS);
  return (
    <div>
      <div className="page-header" style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between"}}>
        <div><h1>Inicio — Local Santiago Centro</h1><p>Resumen operativo conectado a Toteat</p></div>
        <div style={{display:"flex",gap:6}}>
          {["semana","mes"].map(p=>(
            <button key={p} className={`btn btn-sm${period===p?" btn-primary":""}`} onClick={()=>setPeriod(p)}>{p.charAt(0).toUpperCase()+p.slice(1)}</button>
          ))}
        </div>
      </div>
      <div className="metrics">
        <div className="metric"><div className="label">Ventas hoy</div><div className="value">$284.500</div><div className="sub"><span className="up">↑ 12%</span> vs ayer</div></div>
        <div className="metric"><div className="label">Platos vendidos</div><div className="value">47</div><div className="sub"><span className="up">↑ 8</span> vs promedio</div></div>
        <div className="metric"><div className="label">Food cost</div><div className="value">31%</div><div className="sub"><span className="up">✓ Dentro del rango</span></div></div>
        <div className="metric"><div className="label">Alertas stock</div><div className="value" style={{color:"var(--red)"}}>3</div><div className="sub"><span className="down">Requieren atención</span></div></div>
      </div>
      <div className="grid-2">
        <div className="card">
          <div className="card-head"><h3>Ventas por día (última semana)</h3><p>desde Toteat</p></div>
          <div style={{display:"flex",alignItems:"flex-end",gap:8,height:120}}>
            {VENTAS.map((v,i)=>(
              <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
                <span style={{fontSize:10,color:"var(--mid)"}}>{v}k</span>
                <div style={{width:"100%",height:`${(v/max)*90}px`,background:v===max?"var(--accent)":"var(--surface-2)",borderRadius:"4px 4px 0 0",border:"1px solid var(--border)"}}/>
                <span style={{fontSize:10,color:"var(--light)"}}>{DIAS[i]}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="card-head"><h3>Top platos vendidos</h3><p>hoy</p></div>
          {[["Pizza Margherita","18 uds","38%"],["Pasta Carbonara","12 uds","25%"],["Salsa de la casa","9 uds","19%"],["Tiramisú","8 uds","18%"]].map(([n,u,p])=>(
            <div key={n} style={{marginBottom:12}}>
              <div className="progress-label"><span>{n}</span><span>{u}</span></div>
              <div className="progress"><div className="progress-bar bar-green" style={{width:p}}/></div>
            </div>
          ))}
        </div>
      </div>
      <div className="grid-2">
        <div className="card">
          <div className="card-head"><h3>Alertas activas</h3></div>
          {[["Harina 00","Stock bajo (2 kg restantes)","red"],["Tomate triturado","Reponer antes del viernes","amber"],["Aceite de oliva","Por debajo del mínimo","red"]].map(([item,msg,c])=>(
            <div key={item} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 0",borderBottom:"1px solid var(--border)"}}>
              <i className="ti ti-alert-triangle" style={{color:`var(--${c})`,fontSize:16}} aria-hidden="true"/>
              <div style={{flex:1}}><p style={{fontSize:13,fontWeight:500}}>{item}</p><p style={{fontSize:12,color:"var(--mid)"}}>{msg}</p></div>
              <button className="btn btn-sm" onClick={()=>onNavigate("orders")}>Pedir</button>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-head"><h3>Últimas consultas al asistente</h3></div>
          {[["¿Cuánto pedir de harina?","Hace 2h"],["Protocolo de apertura","Ayer 8:30"],["Proveedor de carnes","Ayer 10:15"]].map(([q,t])=>(
            <div key={q} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 0",borderBottom:"1px solid var(--border)"}}>
              <i className="ti ti-message-circle" style={{color:"var(--accent)",fontSize:15}} aria-hidden="true"/>
              <div style={{flex:1}}><p style={{fontSize:13}}>{q}</p><p style={{fontSize:11,color:"var(--light)"}}>{t}</p></div>
            </div>
          ))}
          <button className="btn btn-sm" style={{marginTop:12}} onClick={()=>onNavigate("chat")}>Hacer consulta →</button>
        </div>
      </div>
    </div>
  );
}
