import { Activity, BarChart3, Bell, BookOpen, ChevronDown, History, LayoutDashboard, LogOut, Menu, Settings, Star, Ticket, Users, X } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const links = [["/","Overview",LayoutDashboard],["/tickets","Tickets",Ticket],["/customers","Customers",Users],["/interactions","Interactions",History],["/feedback","Feedback",Star],["/knowledge","Knowledge",BookOpen],["/analytics","Analytics",BarChart3],["/team","Team",Activity]];
export default function AppShell() {
  const [open, setOpen] = useState(false); const { user, logout } = useAuth();
  return <div className="app-shell"><aside className={open ? "sidebar open" : "sidebar"}><div className="brand">Care<strong>Desk</strong><small>Customer registry</small><button onClick={()=>setOpen(false)}><X/></button></div><nav>{links.map(([to,label,Icon])=><NavLink key={to} to={to} end={to==="/"} onClick={()=>setOpen(false)}><Icon size={19}/><span>{label}</span></NavLink>)}</nav><div className="side-bottom"><NavLink to="/settings"><Settings size={19}/><span>Settings</span></NavLink><div className="system"><i/>All systems operational</div></div></aside>{open&&<button className="scrim" onClick={()=>setOpen(false)}/>}<main><header className="topbar"><button className="menu" onClick={()=>setOpen(true)}><Menu/></button><div><h1>Good day, {user?.name?.split(" ")[0] || "Agent"}</h1><p>Customer service operations workspace</p></div><div className="top-actions"><button className="bell"><Bell size={18}/><i>3</i></button><div className="profile"><span>{user?.name?.split(" ").map(x=>x[0]).slice(0,2).join("") || "AM"}</span><div><b>{user?.name}</b><small>{user?.role}</small></div><ChevronDown size={15}/></div><button title="Logout" onClick={logout}><LogOut size={18}/></button></div></header><div className="page"><Outlet/></div></main></div>;
}
