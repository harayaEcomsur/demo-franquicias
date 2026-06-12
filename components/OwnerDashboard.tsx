"use client";
const LOCALS = [
  {id:1,name:"Local Santiago Centro",manager:"Juan Pérez",since:"2022",sales:"$1.840.000",fc:"31%",alerts:3,queries:18,stock:"crítico",trend:"+8%"},
  {id:2,name:"Local Providencia",manager:"Ana Torres",since:"2023",sales:"$2.210.000",fc:"28%",alerts:0,queries:24,stock:"ok",trend:"+15%"},
  {id:3,name:"Local Viña del Mar",manager:"Carlos Ruiz",since:"2023",sales:"$1.580.000",fc:"33%",alerts:1,queries:11,stock:"bajo",trend:"+3%"},
  {id:4,name:"Local Concepción",manager:"María Silva",since:"2024",sales:"$980.000",fc:"29%",alerts:0,queries:8,stock:"ok",trend:"nuevo"},
];
const TOPQ = [
  "¿Cuánto pedir de harina?","Protocolo de apertura","Proveedor de carnes","Temperatura del horno","Manejo de quejas","Fermentación de masa",
];
export default function OwnerDashboard() {
  return (
    <div>
      <div className="page-header">
        <h1>Vista global de la red</h1>
        <p>Todos los locales en tiempo real — conectados a Toteat</p>
      </div>
      <div className="metrics">
        <div className="metric"><div className="label">Locales activos</div><div className="value">4</div><div className="sub"><span className="up">+1</span> vs año anterior</div></div>
        <div className="metric"><div className="label">Ventas consolidadas</div><div className="value" style={{fontSize:20}}>$6.6M</div><div className="sub"><span className="up">↑ 11%</span> esta semana</div></div>
        <div className="metric"><div className="label">Consultas IA hoy</div><div className="value">61</div><div className="sub">en toda la red</div></div>
        <div className="metric"><div className="label">Alertas activas</div><div className="value" style={{color:"var(--red)"}}>4</div><div className="sub"><span className="down">2 locales afectados</span></div></div>
      </div>
      <div className="local-cards">
        {LOCALS.map(l=>{
          const sc = l.stock==="crítico"?"red":l.stock==="bajo"?"amber":"green";
          return (
            <div key={l.id} className="local-card">
              <div className="local-card-head">
                <div>
                  <h4>{l.name}</h4>
                  <p style={{fontSize:11,color:"var(--light)",marginTop:2}}>desde {l.since} · {l.manager}</p>
                </div>
                <span className={`badge badge-${sc}`}>{l.stock}</span>
              </div>
              <div className="local-metrics">
                <div className="local-metric"><div className="lm-label">Ventas semana</div><div className="lm-val">{l.sales}</div></div>
                <div className="local-metric"><div className="lm-label">Food cost</div><div className="lm-val">{l.fc}</div></div>
                <div className="local-metric"><div className="lm-label">Consultas IA</div><div className="lm-val">{l.queries}</div></div>
                <div className="local-metric"><div className="lm-label">Tendencia</div><div className="lm-val" style={{color:l.trend.startsWith("+")?"var(--accent)":"var(--mid)"}}>{l.trend}</div></div>
              </div>
              {l.alerts > 0 && (
                <div style={{marginTop:12,display:"flex",alignItems:"center",gap:6,padding:"8px 10px",background:"var(--red-bg)",borderRadius:8}}>
                  <i className="ti ti-alert-triangle" style={{color:"var(--red)",fontSize:14}} aria-hidden="true"/>
                  <span style={{fontSize:12,color:"var(--red)"}}>{l.alerts} alerta{l.alerts>1?"s":""} de stock</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="grid-2">
        <div className="card">
          <div className="card-head"><h3>Food cost por local</h3><p>meta: &lt; 32%</p></div>
          {LOCALS.map(l=>{
            const n = parseFloat(l.fc);
            const ok = n <= 32;
            return (
              <div key={l.id} style={{marginBottom:12}}>
                <div className="progress-label"><span>{l.name.replace("Local ","")}</span><span style={{color:ok?"var(--accent)":"var(--red)",fontWeight:600}}>{l.fc}</span></div>
                <div className="progress"><div className={`progress-bar ${ok?"bar-green":"bar-red"}`} style={{width:`${Math.min(100,(n/40)*100)}%`}}/></div>
              </div>
            );
          })}
        </div>
        <div className="card">
          <div className="card-head"><h3>Consultas más frecuentes</h3><p>toda la red · hoy</p></div>
          {TOPQ.map((q,i)=>(
            <div key={q} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 0",borderBottom:"1px solid var(--border)"}}>
              <span style={{width:20,height:20,borderRadius:"50%",background:"var(--surface-2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:600,color:"var(--mid)",flexShrink:0}}>{i+1}</span>
              <span style={{fontSize:13,flex:1}}>{q}</span>
              <span style={{fontSize:11,color:"var(--light)"}}>{[18,15,12,9,7,5][i]}x</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
