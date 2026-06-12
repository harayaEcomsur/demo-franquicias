"use client";
import { useState, useRef, useEffect } from "react";
const DEFAULT_KB = `MANUAL DE OPERACIONES — FRANQUICIA DEMO

## HORARIOS Y APERTURA
- Llegar 45 minutos antes de la hora de atención
- Protocolo apertura: 1) Revisar temperatura de refrigeradores (debe estar entre 2-4°C), 2) Encender equipos en orden: plancha, freidoras, vapor, 3) Preparar mise en place, 4) Verificar stock mínimo

## RECETAS ESTÁNDAR

### Salsa de la casa (receta madre)
- Ingredientes para 20 porciones: 500g tomate triturado, 200ml aceite de oliva, 4 dientes de ajo, orégano y albahaca al gusto, sal y pimienta
- Tiempo de preparación: 25 minutos
- Vida útil: 48 horas en refrigeración
- Porción por plato: 60ml (3 cucharadas soperas)

### Masa de pizza (10 unidades tamaño mediano)
- Harina 00: 1kg, Agua tibia: 600ml, Levadura seca: 15g, Sal: 20g, Aceite: 40ml
- Fermentación mínima: 4 horas en frío
- Temperatura horno: 280°C por 8-10 minutos

## PROVEEDORES OFICIALES
- Carnes: Frigorífico Del Sur — Carlos Méndez, +56 9 8765 4321, pedidos mínimo jueves para entrega lunes
- Harinas y secos: Distribuidora Molinera Norte — molineranorte.cl — entrega 48hrs
- Verduras y frescos: Mercado Central — ir martes y viernes, presupuesto semanal máximo $80.000 CLP
- Bebidas: Coca-Cola Chile — solicitar contacto a casa central

## MANEJO DE QUEJAS
1. Escuchar sin interrumpir
2. Pedir disculpas genuinas
3. Ofrecer solución: rehacer el plato O devolver el importe
4. Registrar en libro de novedades: nombre del cliente y hora
5. Casos graves: llamar a casa central +56 2 2345 6789

## ESTÁNDARES DE PRESENTACIÓN
- Uniforme completo: delantal, gorro y guantes en cocina
- Música: nivel máximo 60db, solo playlist aprobada por casa central
- Temperatura del local: entre 20-22°C`;
type Msg = { role:"user"|"assistant"; content:string };
const SUGGS = ["¿Cuántas porciones rinde la salsa de la casa?","¿Cuál es el protocolo de apertura?","¿Quién es el proveedor de carnes?","¿Qué hago si un cliente tiene una queja?"];
export default function Chat({ kb = DEFAULT_KB }: { kb?: string }) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSugg, setShowSugg] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => { bottomRef.current?.scrollIntoView({behavior:"smooth"}); }, [messages, loading]);
  async function send(text?: string) {
    const content = (text ?? input).trim();
    if (!content || loading) return;
    setInput(""); setShowSugg(false);
    const newMsgs: Msg[] = [...messages, {role:"user",content}];
    setMessages(newMsgs); setLoading(true);
    try {
      const res = await fetch("/api/chat", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:newMsgs,knowledgeBase:kb})});
      const data = await res.json();
      const reply = data.reply || data.error || "Error al procesar.";
      setMessages([...newMsgs, {role:"assistant",content:reply}]);
    } catch { setMessages([...newMsgs, {role:"assistant",content:"Error de conexión."}]); }
    setLoading(false);
  }
  return (
    <div>
      <div className="page-header"><h1>Asistente IA</h1><p>Responde con el conocimiento oficial de la marca</p></div>
      <div className="chat-layout">
        <div className="chat-sidebar">
          <div className="chat-sidebar-head"><h4>Base de conocimiento</h4><p>3 documentos activos</p></div>
          <div style={{padding:"10px 10px 0"}}>
            {[["📋","Manual de operaciones"],["📖","Recetas y porciones"],["🚚","Proveedores oficiales"]].map(([icon,name])=>(
              <div key={String(name)} style={{display:"flex",alignItems:"center",gap:8,padding:"9px 10px",borderRadius:8,marginBottom:3,background:"var(--surface-2)"}}>
                <span>{icon}</span><span style={{fontSize:12,color:"var(--mid)"}}>{name}</span>
                <i className="ti ti-circle-check" style={{marginLeft:"auto",color:"var(--accent)",fontSize:13}} aria-hidden="true"/>
              </div>
            ))}
          </div>
          <div style={{padding:"16px 10px 0",marginTop:"auto"}}>
            <div style={{background:"var(--accent-bg)",borderRadius:8,padding:"10px 12px"}}>
              <p style={{fontSize:11,color:"var(--accent)",fontWeight:600,marginBottom:3}}>¿Cómo funciona?</p>
              <p style={{fontSize:11,color:"var(--accent)",lineHeight:1.5}}>El asistente responde SOLO con información de tus documentos. Si algo no está documentado, te lo indica y te pide consultar al franquiciador.</p>
            </div>
          </div>
        </div>
        <div className="chat-main">
          <div className="chat-head">
            <div className="av">IA</div>
            <div><h4>Asistente de la marca</h4><p>Disponible 24/7 · basado en tus documentos</p></div>
            <div className="online-dot" aria-label="En línea"/>
          </div>
          <div className="messages">
            {messages.length === 0 && (
              <div className="msg ai">
                <div className="mav">IA</div>
                <div className="bubble">Hola 👋 Soy el asistente de tu franquicia. Respondo usando solo la información oficial de tu marca — recetas, operaciones, proveedores y protocolos. ¿En qué te ayudo?</div>
              </div>
            )}
            {messages.map((m,i)=>{
              const srcMatch = m.content.match(/\[Fuente:\s*([^\]]+)\]/);
              const clean = m.content.replace(/\[Fuente:[^\]]+\]/g,"").trim();
              return (
                <div key={i} className={`msg${m.role==="user"?" user":""}`}>
                  <div className="mav">{m.role==="user"?"TÚ":"IA"}</div>
                  <div>
                    <div className="bubble">{clean}</div>
                    {srcMatch && m.role==="assistant" && <div><span className="source-tag">📄 {srcMatch[1].trim()}</span></div>}
                  </div>
                </div>
              );
            })}
            {loading && <div className="msg ai"><div className="mav">IA</div><div className="bubble typing-bubble">Pensando…</div></div>}
            <div ref={bottomRef}/>
          </div>
          {showSugg && (
            <div className="suggestions">
              {SUGGS.map(s=><button key={s} className="sugg" onClick={()=>send(s)}>{s}</button>)}
            </div>
          )}
          <div className="input-row">
            <textarea value={input} placeholder="Escribe tu pregunta…" rows={1} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();}}}/>
            <button onClick={()=>send()} disabled={loading}>↑</button>
          </div>
        </div>
      </div>
    </div>
  );
}
