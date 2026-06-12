"use client";
import { useState } from "react";
import Nav from "@/components/Nav";
import Dashboard from "@/components/Dashboard";
import Stock from "@/components/Stock";
import Orders from "@/components/Orders";
import Chat from "@/components/Chat";
import History from "@/components/History";
import OwnerDashboard from "@/components/OwnerDashboard";

type View = "dashboard"|"stock"|"orders"|"chat"|"history"|"owner";
type Role = "franchisee"|"owner";

export default function Home() {
  const [view, setView] = useState<View>("dashboard");
  const [role, setRole] = useState<Role>("franchisee");
  const [orderItem, setOrderItem] = useState<string|undefined>();

  function handleOrder(item: string) {
    setOrderItem(item);
    setView("orders");
  }

  function handleRoleChange(r: Role) {
    setRole(r);
    if (r === "owner") setView("owner");
    else setView("dashboard");
  }

  const stockAlerts = 3;

  return (
    <div className="shell">
      <Nav active={view} onChange={setView} role={role} onRoleChange={handleRoleChange} alerts={stockAlerts}/>
      <main className="content">
        {view === "dashboard" && <Dashboard onNavigate={(v) => setView(v as View)}/>}
        {view === "stock" && <Stock onOrder={handleOrder}/>}
        {view === "orders" && <Orders preselected={orderItem}/>}
        {view === "chat" && <Chat/>}
        {view === "history" && <History/>}
        {view === "owner" && <OwnerDashboard/>}
      </main>
    </div>
  );
}
