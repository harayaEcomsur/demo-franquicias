"use client";
type View = "dashboard"|"stock"|"orders"|"chat"|"history"|"owner";
interface Props { active: View; onChange: (v: View) => void; role: "franchisee"|"owner"; onRoleChange: (r: "franchisee"|"owner") => void; alerts: number; }
export default function Nav({ active, onChange, role, onRoleChange, alerts }: Props) {
  return (
    <nav className="nav">
      <div className="nav-logo">
        <p>Plataforma IA · Demo</p>
        <h2>Franquicia Demo</h2>
      </div>
      <div className="nav-sections">
      <div className="nav-section">
        <p>Operaciones</p>
        {role === "owner" ? (
          <button className={`nav-item${active==="owner"?" active":""}`} onClick={()=>onChange("owner")}>
            <i className="ti ti-chart-pie" aria-hidden="true"/>
            <span className="nav-label">Vista global</span>
          </button>
        ) : (<>
          <button className={`nav-item${active==="dashboard"?" active":""}`} onClick={()=>onChange("dashboard")}>
            <i className="ti ti-layout-dashboard" aria-hidden="true"/>
            <span className="nav-label">Inicio</span>
          </button>
          <button className={`nav-item${active==="stock"?" active":""}`} onClick={()=>onChange("stock")}>
            <i className="ti ti-package" aria-hidden="true"/>
            <span className="nav-label">Stock</span>
            {alerts > 0 && <span className="badge">{alerts}</span>}
          </button>
          <button className={`nav-item${active==="orders"?" active":""}`} onClick={()=>onChange("orders")}>
            <i className="ti ti-truck-delivery" aria-hidden="true"/>
            <span className="nav-label">Pedidos</span>
          </button>
        </>)}
      </div>
      <div className="nav-section">
        <p>Asistente IA</p>
        <button className={`nav-item${active==="chat"?" active":""}`} onClick={()=>onChange("chat")}>
          <i className="ti ti-message-circle" aria-hidden="true"/>
          <span className="nav-label">Chat</span>
        </button>
        <button className={`nav-item${active==="history"?" active":""}`} onClick={()=>onChange("history")}>
          <i className="ti ti-clock" aria-hidden="true"/>
          <span className="nav-label">Historial</span>
        </button>
      </div>
      </div>
      <div className="nav-footer">
        <div style={{display:"flex",gap:4,marginBottom:12}}>
          <button className={`btn btn-sm${role==="franchisee"?" btn-primary":""}`} style={{flex:1,justifyContent:"center"}} onClick={()=>onRoleChange("franchisee")}>Franquiciado</button>
          <button className={`btn btn-sm${role==="owner"?" btn-primary":""}`} style={{flex:1,justifyContent:"center"}} onClick={()=>{onRoleChange("owner");onChange("owner")}}>Franquiciador</button>
        </div>
        <div className="nav-user">
          <div className="av">{role==="owner"?"FR":"FC"}</div>
          <div><p>{role==="owner"?"Carlos (Dueño)":"Local Santiago"}</p><span>{role==="owner"?"Franquiciador":"Franquiciado"}</span></div>
        </div>
      </div>
    </nav>
  );
}
