import { Navigate, Route, Routes } from "react-router-dom";
import AppShell from "./components/AppShell";
import { useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import { Analytics, Customers, Dashboard, Feedback, Interactions, Knowledge, SettingsPage, Team, Tickets } from "./pages/Modules";

function Protected(){const {user}=useAuth();return user?<AppShell/>:<Navigate to="/login" replace/>}
export default function App(){return <Routes><Route path="/login" element={<Login/>}/><Route element={<Protected/>}><Route index element={<Dashboard/>}/><Route path="tickets" element={<Tickets/>}/><Route path="customers" element={<Customers/>}/><Route path="interactions" element={<Interactions/>}/><Route path="feedback" element={<Feedback/>}/><Route path="knowledge" element={<Knowledge/>}/><Route path="analytics" element={<Analytics/>}/><Route path="team" element={<Team/>}/><Route path="settings" element={<SettingsPage/>}/></Route><Route path="*" element={<Navigate to="/"/>}/></Routes>}
