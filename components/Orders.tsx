"use client";
import { useState } from "react";
const SUPPLIERS: Record<string,string> = {
  "Harina 00":"Distribuidora Molinera Norte","Tomate triturado":"Distribuidora Molinera Norte",
  "Aceite de oliva":"Distribuidora Molinera Norte","Carne molida":"Frigorífico Del Sur",
  "Jamón serrano":"Frigorífico Del Sur","Queso mozzarella":"Lácteos del Sur",
  "Albahaca fresca":"Mercado Central","Levadura seca":"Distribuidora Molinera Norte",
  "Sal":"Distribuidora Molinera Norte","Orégano":"Distribuidora Molinera Norte",
};
const ITEMS = Object.keys(SUPPLIERS);
const HISTORY = [
  {id:"#0041",date:"Lun 09 Jun",supplier:"Frigorífico Del Sur",items:"Carne molida 8kg, Jamón 4kg",total:"$42.800",status:"entregado"},
  {id:"#0040",date:"Jue 05 Jun",supplier:"Distribuidora Molinera Norte",items:"Harina 00 20kg, Levadura 500g",total:"$28.500",status:"entregado"},
  {id:"#0039",date:"Lun 02 Jun",supplier:"Mercado Central",items:"Albahaca 10 atados, Tomates 5kg",total:"$15.200",status:"entregado"},
];
interface OrderLine { item: string; qty: string; unit: string; }
export default function Orders({ preselected }: { preselected?: string }) {
  const [lines, setLines] = useState<OrderLine[]>([{ item: preselected||ITEMS[0], qty:"", unit:"kg" }]);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [note, setNote] = useState("");

  function addLine() { setLines(l=>[...l,{item:ITEMS[0],qty:"",unit:"kg"}]); }
  function removeLine(i:number) { setLines(l=>l.filter((_,j)=>j!==i)); }
  function updateLine(i:number, field:keyof OrderLine, val:string) {
    setLines(l=>l.map((ln,j)=>j===i?{...ln,[field]:val}:ln));
  }
  function sendOrder() {
    setSending(true);
    setTimeout(()=>{ setSending(false); setSent(true); }, 1800);
  }

  const supplier = SUPPLIERS[lines[0]?.item] || "Proveedor";

  return (
    <div>
      <div className="page-header">
        <h1>Pedidos a proveedores</h1>
        <p>Genera y envía órdenes de compra basadas en el stock actual</p>
      </div>

      {sent ? (
        <div className="card" style={{textAlign:"center",padding:40}}>
          <i className="ti ti-circle-check" style={{fontSize:48,color:"var(--accent)",marginBottom:16}} aria-hidden="true"/>
          <h3 style={{fontSize:18,marginBottom:8}}>Pedido enviado correctamente</h3>
          <p style={{color:"var(--mid)",marginBottom:20}}>El proveedor <strong>{supplier}</strong> recibió el pedido por email y WhatsApp.</p>
          <div style={{background:"var(--surface-2)",borderRadius:10,padding:"14px 18px",display:"inline-block",textAlign:"left",marginBottom:24}}>
            {lines.map((l,i)=><p key={i} style={{fontSize:13,margin:"3px 0"}}>{l.qty} {l.unit} de <strong>{l.item}</strong></p>)}
          </div>
          <br/>
          <button className="btn" onClick={()=>{ setSent(false); setLines([{item:ITEMS[0],qty:"",unit:"kg"}]); }}>
            Generar otro pedido
          </button>
        </div>
      ) : (
        <>
          <div className="card" style={{marginBottom:16}}>
            <div className="card-head">
              <h3>Nuevo pedido</h3>
              <span className="badge badge-blue">Proveedor: {supplier}</span>
            </div>
            <div className="card" style={{background:"var(--amber-bg)",border:"1px solid var(--amber-mid)",marginBottom:16,padding:"10px 14px"}}>
              <p style={{fontSize:13,color:"var(--amber)"}}>
                <i className="ti ti-bulb" aria-hidden="true" style={{marginRight:6}}/>
                <strong>Sugerencia IA:</strong> Basado en las ventas de los últimos 7 días y el feriado del lunes, se recomienda aumentar el pedido de harina un 30% y reponer aceite de oliva urgente.
              </p>
            </div>
            {lines.map((line,i)=>(
              <div key={i} className="form-row" style={{marginBottom:10}}>
                <div className="form-group">
                  {i===0 && <label>Insumo</label>}
                  <select value={line.item} onChange={e=>updateLine(i,"item",e.target.value)}>
                    {ITEMS.map(it=><option key={it}>{it}</option>)}
                  </select>
                </div>
                <div className="form-group" style={{maxWidth:100}}>
                  {i===0 && <label>Cantidad</label>}
                  <input type="number" placeholder="0" value={line.qty} onChange={e=>updateLine(i,"qty",e.target.value)}/>
                </div>
                <div className="form-group" style={{maxWidth:80}}>
                  {i===0 && <label>Unidad</label>}
                  <select value={line.unit} onChange={e=>updateLine(i,"unit",e.target.value)}>
                    {["kg","g","lt","ml","unid","atados"].map(u=><option key={u}>{u}</option>)}
                  </select>
                </div>
                <button className="btn btn-sm" style={{marginTop:i===0?20:0,color:"var(--red)"}} onClick={()=>removeLine(i)} disabled={lines.length===1}>
                  <i className="ti ti-trash" aria-hidden="true"/>
                </button>
              </div>
            ))}
            <button className="btn btn-sm" onClick={addLine} style={{marginBottom:14}}>
              <i className="ti ti-plus" aria-hidden="true"/> Agregar insumo
            </button>
            <div className="form-group">
              <label>Nota para el proveedor (opcional)</label>
              <input type="text" placeholder="Ej: Entrega antes del mediodía" value={note} onChange={e=>setNote(e.target.value)} style={{width:"100%"}}/>
            </div>
          </div>
          <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
            <button className="btn">Vista previa</button>
            <button className="btn btn-accent" onClick={sendOrder} disabled={sending||lines.every(l=>!l.qty)}>
              {sending ? <><i className="ti ti-loader spinning" aria-hidden="true"/> Enviando…</> : <><i className="ti ti-send" aria-hidden="true"/> Enviar a {supplier}</>}
            </button>
          </div>
        </>
      )}

      <div className="card" style={{marginTop:20}}>
        <div className="card-head"><h3>Historial de pedidos</h3></div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Pedido</th><th>Fecha</th><th>Proveedor</th><th>Detalle</th><th>Total</th><th>Estado</th></tr></thead>
            <tbody>
              {HISTORY.map(o=>(
                <tr key={o.id}>
                  <td>{o.id}</td>
                  <td>{o.date}</td>
                  <td>{o.supplier}</td>
                  <td style={{color:"var(--mid)",maxWidth:200}}>{o.items}</td>
                  <td>{o.total}</td>
                  <td><span className="badge badge-green">{o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
