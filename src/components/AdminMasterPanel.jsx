import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Lock,
  Unlock,
  Plus,
  ExternalLink,
  Copy,
  CheckCircle2,
  AlertTriangle,
  MessageCircle,
  CalendarPlus,
  Trash2,
  Building2,
  LogOut,
} from 'lucide-react';
import { companyData } from '../data/companyData';

const STORAGE_KEY = 'labcampez_master_clients_v1';

const INITIAL_CLIENTS = [
  {
    id: 'cli-1',
    clientName: 'TrainMaster Demo (GYM)',
    systemId: 'trainmaster',
    systemName: 'TrainMaster (GYM)',
    url: 'https://trainmaster.vercel.app',
    phone: '50661450104',
    monthlyCrc: 20000,
    nextDueDate: new Date(Date.now() + 18 * 86400000).toISOString().slice(0, 10),
    status: 'active',
    notes: 'Instancia principal de demostración',
  },
  {
    id: 'cli-2',
    clientName: 'Clínica Ejemplo Alajuela',
    systemId: 'controlcitas',
    systemName: 'ControlCitas',
    url: 'https://citas-ejemplo.vercel.app',
    phone: '50688001122',
    monthlyCrc: 15000,
    nextDueDate: new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10),
    status: 'active',
    notes: 'Cobro por SINPE cada mes',
  },
  {
    id: 'cli-3',
    clientName: 'Bar La Esquina',
    systemId: 'rokola',
    systemName: 'Rokola Digital',
    url: 'https://rokola-esquina.vercel.app',
    phone: '50688994455',
    monthlyCrc: 20000,
    nextDueDate: new Date(Date.now() - 2 * 86400000).toISOString().slice(0, 10),
    status: 'suspended',
    notes: 'Pendiente de pago mensual',
  },
];

function addOneMonth(dateStr) {
  const base = dateStr ? new Date(`${dateStr}T12:00:00`) : new Date();
  base.setMonth(base.getMonth() + 1);
  return base.toISOString().slice(0, 10);
}

function daysUntil(dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(`${dateStr}T00:00:00`);
  return Math.round((target.getTime() - today.getTime()) / 86400000);
}

export default function AdminMasterPanel({ onClose }) {
  const [unlocked, setUnlocked] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [clients, setClients] = useState(INITIAL_CLIENTS);
  const [filterSystem, setFilterSystem] = useState('all');
  const [copiedId, setCopiedId] = useState(null);

  const [clientName, setClientName] = useState('');
  const [systemId, setSystemId] = useState('trainmaster');
  const [url, setUrl] = useState('');
  const [phone, setPhone] = useState('');
  const [monthlyCrc, setMonthlyCrc] = useState(20000);
  const [nextDueDate, setNextDueDate] = useState(addOneMonth(new Date().toISOString().slice(0, 10)));
  const [notes, setNotes] = useState('');

  useEffect(() => {
    fetch('/api/admin-auth')
      .then((r) => (r.ok ? r.json() : { authenticated: false }))
      .then((d) => {
        if (d?.authenticated) setUnlocked(true);
      })
      .catch(() => {})
      .finally(() => setCheckingSession(false));
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setClients(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
    } catch {
      // Ignore storage errors
    }
  }, [clients]);

  const stats = useMemo(() => {
    const active = clients.filter((c) => c.status === 'active');
    const suspended = clients.filter((c) => c.status === 'suspended');
    const dueSoon = active.filter((c) => daysUntil(c.nextDueDate) <= 5);
    const monthlyTotal = active.reduce((acc, c) => acc + Number(c.monthlyCrc || 0), 0);
    return {
      total: clients.length,
      activeCount: active.length,
      suspendedCount: suspended.length,
      dueSoonCount: dueSoon.length,
      monthlyTotal,
    };
  }, [clients]);

  const visibleClients = useMemo(() => {
    if (filterSystem === 'all') return clients;
    return clients.filter((c) => c.systemId === filterSystem);
  }, [clients, filterSystem]);

  const handleUnlock = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.authenticated) {
        setUnlocked(true);
        setPassword('');
      } else {
        setAuthError(data.error || 'No se pudo iniciar sesión.');
      }
    } catch {
      setAuthError('Error de conexión con el servidor de autenticación.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin-auth', { method: 'DELETE' }).catch(() => {});
    setUnlocked(false);
    setUsername('');
    setPassword('');
  };

  const handleAddClient = (e) => {
    e.preventDefault();
    if (!clientName.trim() || !url.trim()) return;
    const plat = companyData.platforms.find((p) => p.id === systemId);
    const newItem = {
      id: `cli-${Date.now().toString().slice(-5)}`,
      clientName: clientName.trim(),
      systemId,
      systemName: plat ? plat.name : systemId,
      url: url.trim().startsWith('http') ? url.trim() : `https://${url.trim()}`,
      phone: phone.replace(/\D/g, ''),
      monthlyCrc: Number(monthlyCrc) || 0,
      nextDueDate,
      status: 'active',
      notes: notes.trim(),
    };
    setClients((prev) => [newItem, ...prev]);
    setClientName('');
    setUrl('');
    setPhone('');
    setNotes('');
  };

  const handleRenew = (id) => {
    setClients((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: 'active', nextDueDate: addOneMonth(c.nextDueDate) }
          : c
      )
    );
  };

  const handleToggleStatus = (id) => {
    setClients((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: c.status === 'active' ? 'suspended' : 'active' }
          : c
      )
    );
  };

  const handleDelete = (id) => {
    setClients((prev) => prev.filter((c) => c.id !== id));
  };

  const handleCopy = (id, link) => {
    navigator.clipboard?.writeText(link);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md overflow-y-auto p-4 sm:p-6">
      <div className="max-w-6xl mx-auto rounded-2xl border border-slate-800 bg-[#0b1120] text-slate-100 shadow-2xl overflow-hidden">
        {/* Top Bar */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between gap-4 bg-slate-900/70">
          <div className="flex items-center gap-2.5">
            <Building2 className="w-5 h-5 text-emerald-400" />
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white">
                Panel Maestro Lab-CAMPEZ · Control de Sistemas y Cobros
              </h2>
              <p className="text-xs text-slate-400">
                Administra en un solo lugar cada despliegue duplicado, su enlace, mensualidad y estado.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {unlocked && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 text-xs text-slate-300 hover:bg-slate-800"
              >
                <LogOut className="w-3.5 h-3.5" /> Salir
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800"
              aria-label="Cerrar panel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {checkingSession ? (
          <div className="p-12 text-center text-xs text-slate-400">
            Verificando sesión segura...
          </div>
        ) : !unlocked ? (
          <form onSubmit={handleUnlock} className="max-w-sm mx-auto my-12 p-6 rounded-2xl border border-slate-800 bg-slate-900/60 space-y-4">
            <div className="flex items-center gap-2 text-emerald-400">
              <Lock className="w-5 h-5" />
              <h3 className="text-sm font-bold text-white">Acceso exclusivo de administrador</h3>
            </div>
            <p className="text-xs text-slate-400">
              Ingresa tus credenciales configuradas en las variables de entorno del servidor (<code className="text-emerald-300 font-mono">ADMIN_USER</code> / <code className="text-emerald-300 font-mono">ADMIN_PASSWORD</code>).
            </p>
            {authError && (
              <p className="text-xs text-rose-300 bg-rose-950/50 border border-rose-500/30 rounded-lg px-3 py-2">
                {authError}
              </p>
            )}
            <input
              type="text"
              required
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Usuario"
              autoFocus
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Contraseña"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
            <button
              type="submit"
              disabled={authLoading}
              className="w-full rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-bold text-xs py-2.5 uppercase tracking-wider"
            >
              {authLoading ? 'Verificando...' : 'Entrar al Panel Maestro'}
            </button>
          </form>
        ) : (
          <div className="p-6 space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                <p className="text-xs text-slate-400">Sistemas registrados</p>
                <p className="text-2xl font-extrabold text-white mt-1">{stats.total}</p>
              </div>
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4">
                <p className="text-xs text-emerald-300">Activos ({stats.activeCount})</p>
                <p className="text-2xl font-extrabold text-emerald-400 mt-1">
                  ₡{stats.monthlyTotal.toLocaleString('es-CR')}
                  <span className="text-xs font-normal text-slate-400">/mes</span>
                </p>
              </div>
              <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-4">
                <p className="text-xs text-amber-300">Por vencer (≤5 días)</p>
                <p className="text-2xl font-extrabold text-amber-400 mt-1">{stats.dueSoonCount}</p>
              </div>
              <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-4">
                <p className="text-xs text-rose-300">Suspendidos</p>
                <p className="text-2xl font-extrabold text-rose-400 mt-1">{stats.suspendedCount}</p>
              </div>
            </div>

            {/* Add New Client Deployment Form */}
            <form onSubmit={handleAddClient} className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 space-y-3">
              <div className="flex items-center gap-2">
                <Plus className="w-4 h-4 text-emerald-400" />
                <h3 className="text-sm font-bold text-white">Registrar nuevo sistema / duplicado de cliente</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Nombre del cliente / negocio"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
                />
                <select
                  value={systemId}
                  onChange={(e) => setSystemId(e.target.value)}
                  className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
                >
                  {companyData.platforms.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  required
                  placeholder="Enlace (ej. gym-titan.vercel.app)"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  placeholder="WhatsApp (ej. 50688887777)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
                />
                <input
                  type="number"
                  min={0}
                  step={1000}
                  placeholder="Mensualidad ₡"
                  value={monthlyCrc}
                  onChange={(e) => setMonthlyCrc(e.target.value)}
                  className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
                />
                <input
                  type="date"
                  value={nextDueDate}
                  onChange={(e) => setNextDueDate(e.target.value)}
                  className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
                />
              </div>
              <div className="flex flex-wrap gap-3 items-center justify-between">
                <input
                  type="text"
                  placeholder="Notas (ej. Paga por SINPE, incluye parqueo, etc.)"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="flex-1 min-w-[240px] rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs px-4 py-2"
                >
                  Agregar al Panel
                </button>
              </div>
            </form>

            {/* Filter + Client List */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-sm font-bold text-white">Clientes y despliegues activos</h3>
                <select
                  value={filterSystem}
                  onChange={(e) => setFilterSystem(e.target.value)}
                  className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-white"
                >
                  <option value="all">Todos los sistemas</option>
                  {companyData.platforms.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2.5">
                {visibleClients.map((c) => {
                  const left = daysUntil(c.nextDueDate);
                  const isDueSoon = c.status === 'active' && left <= 5;
                  const waText = `Hola ${c.clientName}, te recordamos tu mensualidad de ${c.systemName} por ₡${Number(c.monthlyCrc).toLocaleString('es-CR')} (vencimiento: ${c.nextDueDate}).`;
                  return (
                    <div
                      key={c.id}
                      className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 flex flex-wrap items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-white">{c.clientName}</span>
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-sky-300 font-mono">
                            {c.systemName}
                          </span>
                          {c.status === 'suspended' ? (
                            <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-semibold">
                              <Lock className="w-3 h-3" /> Suspendido
                            </span>
                          ) : isDueSoon ? (
                            <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-semibold">
                              <AlertTriangle className="w-3 h-3" /> Vence en {left}d
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold">
                              <CheckCircle2 className="w-3 h-3" /> Al día ({left}d)
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                          <a
                            href={c.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-emerald-400 hover:underline font-mono"
                          >
                            {c.url} <ExternalLink className="w-3 h-3" />
                          </a>
                          <span>· ₡{Number(c.monthlyCrc).toLocaleString('es-CR')}/mes</span>
                          <span>· Corte: {c.nextDueDate}</span>
                          {c.notes && <span className="text-slate-500">· {c.notes}</span>}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopy(c.id, c.url)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs text-slate-200 hover:bg-slate-800"
                        >
                          <Copy className="w-3.5 h-3.5" /> {copiedId === c.id ? 'Copiado' : 'Copiar link'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRenew(c.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-950/30 px-2.5 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-900/40"
                        >
                          <CalendarPlus className="w-3.5 h-3.5" /> Registrar pago (+1 mes)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(c.id)}
                          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                            c.status === 'active'
                              ? 'border border-rose-500/40 text-rose-300 hover:bg-rose-950/30'
                              : 'border border-emerald-500/40 text-emerald-300 hover:bg-emerald-950/30'
                          }`}
                        >
                          {c.status === 'active' ? (
                            <>
                              <Lock className="w-3.5 h-3.5" /> Suspender
                            </>
                          ) : (
                            <>
                              <Unlock className="w-3.5 h-3.5" /> Activar
                            </>
                          )}
                        </button>
                        {c.phone && (
                          <a
                            href={`https://wa.me/${c.phone}?text=${encodeURIComponent(waText)}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-2.5 py-1.5 text-xs font-semibold text-white"
                          >
                            <MessageCircle className="w-3.5 h-3.5" /> Cobrar
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDelete(c.id)}
                          className="p-1.5 rounded-lg border border-slate-800 text-slate-500 hover:text-rose-400 hover:border-rose-500/40"
                          title="Eliminar registro"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
