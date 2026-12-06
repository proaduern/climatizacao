'use client';

import React, { useState, useEffect } from 'react';
import {
  Snowflake,
  ShieldCheck,
  Building2,
  Wrench,
  UserCheck,
  ExternalLink,
  ChevronDown,
  RefreshCw,
  LogOut,
  Sparkles,
  Users,
} from 'lucide-react';

interface NavbarProps {
  currentUser: any;
  onRoleSwitched: () => void;
  activeTab?: string;
  onTabChange?: (tab: any) => void;
}

export default function Navbar({ currentUser, onRoleSwitched, activeTab, onTabChange }: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [switching, setSwitching] = useState(false);
  const [usuariosReais, setUsuariosReais] = useState<any[]>([]);

  // Carrega usuários reais cadastrados no sistema / Portal PROAD
  useEffect(() => {
    if (!dropdownOpen) return;
    fetch('/api/usuarios')
      .then((res) => res.json())
      .then((data) => {
        if (data.usuarios) {
          setUsuariosReais(data.usuarios.filter((u: any) => u.ativo !== false));
        }
      })
      .catch(() => {});
  }, [dropdownOpen]);

  const getBadgeColor = (role: string) => {
    switch (role) {
      case 'ADMIN':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      case 'FISCAL_TECNICO':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
      case 'FISCAL_ADM':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'ENGENHARIA_SOBE':
        return 'bg-orange-500/20 text-orange-300 border-orange-500/30';
      case 'EMPRESA':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
      default:
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30';
    }
  };

  const dynamicPersonas = usuariosReais.map((u) => ({
    role: u.role,
    nome: u.nome,
    email: u.email,
    cargo: u.unidade?.sigla
      ? `${u.unidade.sigla} • ${u.unidade.nome}`
      : u.empresa?.razaoSocial || u.email,
    badgeColor: getBadgeColor(u.role),
  }));

  const handleSwitchPersona = async (email: string) => {
    setSwitching(true);
    try {
      const res = await fetch('/api/auth/role-switch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetEmail: email }),
      });
      if (res.ok) {
        setDropdownOpen(false);
        onRoleSwitched();
      }
    } finally {
      setSwitching(false);
    }
  };

  const portalUrl =
    process.env.NEXT_PUBLIC_PORTAL_URL ||
    (typeof window !== 'undefined' && window.location.hostname === 'localhost'
      ? 'http://localhost:3001'
      : 'https://portal-proad.vercel.app');

  return (
    <header className="sticky top-0 z-40 h-[54px] border-b-[2.5px] border-[#009FDF] bg-[#353C7C] px-4 md:px-6 text-white shadow-md flex items-center">
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-4">
        {/* Identidade Oficial UERN + SIG-CLIMA */}
        <div className="flex items-center gap-3.5 shrink-0">
          <div className="flex flex-col items-start leading-none">
            <img
              src="/logo-uern-branca.png"
              alt="UERN"
              className="h-[19px] w-auto object-contain"
            />
            <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.13em] text-[#C7E8FA] whitespace-nowrap">
              SIG-CLIMA • Climatização
            </span>
          </div>
          <div className="hidden h-7 w-px bg-white/20 md:block" />
          <span className="hidden md:inline-block text-xs font-semibold text-white/90 whitespace-nowrap">
            Gestão de Climatização e Refrigeração • PROAD
          </span>
        </div>

        {/* User Info & Persona Switcher */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Seletor de Persona para Testes Rápidos */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex h-[34px] items-center gap-2 px-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-xs text-white transition cursor-pointer"
              title="Trocar perfil de acesso"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <div className="text-left hidden sm:block leading-tight">
                <div className="max-w-[140px] truncate text-[11.5px] font-bold text-white">{currentUser?.nome}</div>
                <div className="max-w-[140px] truncate text-[9.5px] text-[#C7E8FA]">
                  {currentUser?.role === 'ADMIN' && '👑 Admin PROAD'}
                  {currentUser?.role === 'DEMANDANTE' && `🏛️ ${currentUser?.unidadeSigla || 'Unidade'}`}
                  {currentUser?.role === 'EMPRESA' && (currentUser?.empresaRazaoSocial ? `🛠️ ${currentUser.empresaRazaoSocial}` : '🛠️ L O DOS SANTOS')}
                  {currentUser?.role === 'FISCAL_TECNICO' && '📐 Fiscal Técnico (SGC)'}
                  {currentUser?.role === 'ENGENHARIA_SOBE' && '🏗️ Engenharia SOBE'}
                  {currentUser?.role === 'FISCAL_ADM' && '📋 Fiscal Adm (SGC)'}
                  {currentUser?.role === 'GESTOR_CONTRATO' && '🏛️ Gestor Contrato (SGC)'}
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-80 max-h-[80vh] overflow-y-auto rounded-2xl bg-slate-900 border border-white/15 shadow-2xl p-2 z-50 text-xs animate-in fade-in zoom-in-95">
                <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-white/10 mb-1 flex items-center justify-between">
                  <span>Simular Perfil de Acesso</span>
                  {switching && <RefreshCw className="w-3 h-3 animate-spin text-cyan-400" />}
                </div>

                <div className="space-y-1">
                  {dynamicPersonas.map((p) => {
                    const isSelected = currentUser?.email === p.email;
                    return (
                      <button
                        key={p.email}
                        type="button"
                        onClick={() => handleSwitchPersona(p.email)}
                        disabled={switching}
                        className={`w-full text-left p-2.5 rounded-xl transition flex flex-col gap-0.5 ${
                          isSelected
                            ? 'bg-cyan-500/20 border border-cyan-500/40 text-cyan-200'
                            : 'hover:bg-slate-800/80 text-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white truncate max-w-[180px]">{p.nome}</span>
                          <span className={`text-[9px] px-1.5 py-0.5 rounded border font-semibold ${p.badgeColor}`}>
                            {p.role}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-400 truncate">{p.cargo}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Botão Retornar ao Hub PROAD */}
          <a
            href={`${portalUrl}/hub`}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs text-slate-300 hover:text-white transition shadow-sm border border-white/10"
            title="Voltar ao Portal Central da PROAD"
          >
            <Building2 className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden md:inline">Portal PROAD</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>
        </div>
      </div>
    </header>
  );
}
