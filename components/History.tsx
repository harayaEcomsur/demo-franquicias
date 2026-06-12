"use client";
const HIST = [
  {id:1,q:"¿Cuántas porciones rinde la salsa de la casa?",a:"La salsa de la casa rinde 20 porciones por preparación, con 60ml (3 cucharadas soperas) por plato.",src:"Recetas y porciones",date:"Hoy 14:32",user:"María (cocinera)"},
  {id:2,q:"¿Cuál es el protocolo de apertura del local?",a:"El protocolo de apertura indica llegar 45 minutos antes: revisar temperatura de refrigeradores (2-4°C), encender equipos en orden (plancha, freidoras, vapor), preparar mise en place y verificar stock mínimo.",src:"Manual de operaciones",date:"Hoy 08:15",user:"Juan (encargado)"},
  {id:3,q:"¿Quién es el proveedor de carnes?",a:"El proveedor oficial de carnes es Frigorífico Del Sur. Contacto: Carlos Méndez, +56 9 8765 4321. Los pedidos deben realizarse como mínimo el jueves para recibir entrega el lunes.",src:"Proveedores",date:"Ayer 16:40",user:"María (cocinera)"},
  {id:4,q:"¿Qué hago si un cliente tiene una queja?",a:"El protocolo indica: 1) Escuchar sin interrumpir, 2) Pedir disculpas genuinas, 3) Ofrecer rehacer el plato o devolver el importe, 4) Registrar en el libro de novedades con nombre y hora.",src:"Manual de operaciones",date:"Ayer 12:05",user:"Pedro (mozo)"},
  {id:5,q:"¿A qué temperatura debe estar el horno para la pizza?",a:"La temperatura del horno para pizza es 280°C, con un tiempo de cocción de 8 a 10 minutos.",src:"Recetas y porciones",date:"Lun 09 Jun",user:"María (cocinera)"},
  {id:6,q:"¿Cuánto tiempo fermenta la masa de pizza?",a:"La masa de pizza requiere una fermentación mínima de 4 horas en frío antes de usarse.",src:"Recetas y porciones",date:"Lun 09 Jun",user:"Juan (encargado)"},
];
export default function History() {
  return (
    <div>
      <div className="page-header">
        <h1>Historial de consultas</h1>
        <p>Todas las preguntas realizadas al asistente IA en este local</p>
      </div>
      <div className="metrics" style={{gridTemplateColumns:"repeat(3,1fr)"}}>
        <div className="metric"><div className="label">Total consultas</div><div className="value">47</div><div className="sub">este mes</div></div>
        <div className="metric"><div className="label">Más consultado</div><div className="value" style={{fontSize:16,marginTop:4}}>Recetas</div><div className="sub">38% de las consultas</div></div>
        <div className="metric"><div className="label">Tiempo ahorrado</div><div className="value">~4h</div><div className="sub">en llamadas al franquiciador</div></div>
      </div>
      <div className="card">
        <div className="card-head"><h3>Consultas recientes</h3><p>Últimos 7 días</p></div>
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          {HIST.map(h=>(
            <div key={h.id} style={{border:"1px solid var(--border)",borderRadius:10,padding:16}}>
              <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:10,gap:12}}>
                <div style={{display:"flex",gap:8,alignItems:"flex-start",flex:1}}>
                  <i className="ti ti-message-circle" style={{color:"var(--accent)",fontSize:16,flexShrink:0,marginTop:1}} aria-hidden="true"/>
                  <p style={{fontSize:13,fontWeight:500,color:"var(--ink)"}}>{h.q}</p>
                </div>
                <span className="badge badge-gray" style={{flexShrink:0}}>{h.date}</span>
              </div>
              <div style={{background:"var(--surface-2)",borderRadius:8,padding:"10px 12px",marginBottom:10,marginLeft:24}}>
                <p style={{fontSize:13,color:"var(--mid)",lineHeight:1.6}}>{h.a}</p>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:8,marginLeft:24}}>
                <span className="badge badge-green"><i className="ti ti-file-text" aria-hidden="true"/>{h.src}</span>
                <span style={{fontSize:11,color:"var(--light)"}}>Consultó: {h.user}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
