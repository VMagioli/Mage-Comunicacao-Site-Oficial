"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase-client';
import { Lock, Mail, AlertCircle, Eye, EyeOff, ArrowLeft, ShieldCheck, Clock } from 'lucide-react';

const MAX_ATTEMPTS = 5;
const COOLDOWN_SECONDS = 60;
const ADMIN_SESSION_COOKIE = 'mage_admin_alive';

function setVolatileSessionCookie() {
  const secure = typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${ADMIN_SESSION_COOKIE}=1; path=/; SameSite=Strict${secure}`;
}

function clearVolatileSessionCookie() {
  document.cookie = `${ADMIN_SESSION_COOKIE}=; path=/; Max-Age=0; SameSite=Strict`;
}

function cleanLegacyLocalStorageTokens() {
  try {
    Object.keys(localStorage).forEach((k) => {
      if (k.startsWith('sb-') && k.endsWith('-auth-token')) {
        localStorage.removeItem(k);
      }
    });
  } catch {
    // ignore storage errors
  }
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  // Cooldown anti-brute-force
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [cooldownRemaining, setCooldownRemaining] = useState(0);

  // Etapa 2FA (TOTP)
  const [mfaStep, setMfaStep] = useState(false);
  const [mfaFactorId, setMfaFactorId] = useState<string | null>(null);
  const [mfaCode, setMfaCode] = useState('');

  useEffect(() => {
    cleanLegacyLocalStorageTokens();

    const params = new URLSearchParams(window.location.search);
    if (params.get('error') === 'unauthorized') {
      setError('Esta conta não possui permissão administrativa para acessar o MAGE Studio.');
    } else if (params.get('reason') === 'session_ended') {
      setInfoMsg('Sessão encerrada ao fechar o navegador. Faça login novamente para continuar.');
    } else if (params.get('step') === 'mfa') {
      // Usuário autenticado com aal1 mas 2FA pendente
      const supabase = createClient();
      supabase.auth.mfa.listFactors().then(({ data }) => {
        const verifiedTotp = data?.totp?.find((f) => f.status === 'verified');
        if (verifiedTotp) {
          setMfaFactorId(verifiedTotp.id);
          setMfaStep(true);
        }
      });
    }
  }, []);

  useEffect(() => {
    if (cooldownRemaining <= 0) return;
    const timer = setInterval(() => {
      setCooldownRemaining((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldownRemaining]);

  const registerFailure = (genericMessage: string) => {
    const nextAttempts = failedAttempts + 1;
    setFailedAttempts(nextAttempts);
    if (nextAttempts >= MAX_ATTEMPTS) {
      setCooldownRemaining(COOLDOWN_SECONDS);
      setFailedAttempts(0);
      setError(`Muitas tentativas incorretas. Aguarde ${COOLDOWN_SECONDS}s para tentar novamente.`);
    } else {
      setError(genericMessage);
    }
  };

  const finishRedirect = () => {
    router.refresh();
    const searchParams = new URLSearchParams(window.location.search);
    const nextPath = searchParams.get('next');
    router.push(nextPath && nextPath.startsWith('/admin') ? nextPath : '/admin');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || cooldownRemaining > 0) return;

    setLoading(true);
    setError(null);
    setInfoMsg(null);

    // Grava o cookie volátil da sessão ANTES do signIn para evitar race conditions
    setVolatileSessionCookie();

    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (authError) {
      clearVolatileSessionCookie();
      registerFailure('E-mail ou senha inválidos. Verifique suas credenciais.');
      setLoading(false);
      return;
    }

    // Verifica se o usuário tem 2FA (TOTP) ativo
    const { data: aalData } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    if (aalData?.nextLevel === 'aal2' && aalData?.currentLevel !== 'aal2') {
      const { data: factors } = await supabase.auth.mfa.listFactors();
      const verifiedTotp = factors?.totp?.find((f) => f.status === 'verified');
      if (verifiedTotp) {
        setMfaFactorId(verifiedTotp.id);
        setMfaStep(true);
        setLoading(false);
        return;
      }
    }

    setFailedAttempts(0);
    finishRedirect();
  };

  const handleVerifyMfa = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mfaFactorId || mfaCode.trim().length < 6 || cooldownRemaining > 0) return;

    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { data: challenge, error: challengeErr } = await supabase.auth.mfa.challenge({
      factorId: mfaFactorId,
    });

    if (challengeErr || !challenge) {
      registerFailure('Não foi possível iniciar a verificação 2FA. Tente novamente.');
      setLoading(false);
      return;
    }

    const { error: verifyErr } = await supabase.auth.mfa.verify({
      factorId: mfaFactorId,
      challengeId: challenge.id,
      code: mfaCode.trim(),
    });

    if (verifyErr) {
      registerFailure('Código de verificação inválido ou expirado.');
      setMfaCode('');
      setLoading(false);
      return;
    }

    setVolatileSessionCookie();
    setFailedAttempts(0);
    finishRedirect();
  };

  const handleCancelMfa = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    clearVolatileSessionCookie();
    setMfaStep(false);
    setMfaFactorId(null);
    setMfaCode('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] flex items-center justify-center px-4 relative overflow-hidden font-sans">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-md w-full relative z-10">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={13} />
            Voltar para o site
          </Link>
        </div>

        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 text-white font-bold text-xl tracking-wider shadow-[0_0_20px_rgba(59,130,246,0.3)] mb-4">
            {mfaStep ? <ShieldCheck size={24} /> : 'M'}
          </div>
          <h1 className="text-2xl font-medium text-white tracking-tight">
            {mfaStep ? 'Verificação em 2 Etapas' : 'MAGE Studio'}
          </h1>
          <p className="text-xs text-slate-400 font-light mt-2">
            {mfaStep
              ? '// Digite o código de 6 dígitos do seu aplicativo autenticador'
              : '// Acesso administrativo • Sessão encerrada ao fechar o navegador'}
          </p>
        </div>

        {/* Card Box */}
        <div className="bg-[#111923]/75 backdrop-blur-md border border-white/5 rounded-2xl p-6 md:p-8 hover:border-white/10 transition-colors duration-300">
          {infoMsg && (
            <div className="mb-5 p-3.5 bg-blue-500/10 border border-blue-500/20 rounded-xl text-xs text-blue-300 flex items-center gap-2.5">
              <Clock size={16} className="shrink-0" />
              <span>{infoMsg}</span>
            </div>
          )}

          {error && (
            <div className="mb-5 p-3.5 bg-red-500/10 border border-red-500/20 rounded-xl text-xs text-red-400 flex items-center gap-2.5">
              <AlertCircle size={16} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {mfaStep ? (
            <form onSubmit={handleVerifyMfa} className="space-y-5">
              <div className="space-y-1.5">
                <label
                  htmlFor="mfa-code"
                  className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block"
                >
                  Código do Autenticador (6 dígitos)
                </label>
                <input
                  id="mfa-code"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={mfaCode}
                  onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="000000"
                  required
                  autoFocus
                  className="w-full bg-[#0B0F19]/80 border border-white/10 focus:border-blue-500/40 rounded-xl px-4 py-3.5 text-center text-xl font-mono tracking-[0.45em] text-white placeholder-slate-600 focus:outline-none transition duration-200"
                />
              </div>

              <button
                type="submit"
                disabled={loading || mfaCode.length < 6 || cooldownRemaining > 0}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 text-white rounded-xl text-xs font-semibold tracking-wider transition duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : cooldownRemaining > 0 ? (
                  `AGUARDE ${cooldownRemaining}s`
                ) : (
                  'VERIFICAR E ENTRAR'
                )}
              </button>

              <button
                type="button"
                onClick={handleCancelMfa}
                className="w-full py-2 text-xs font-mono text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                Cancelar e usar outra conta
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-1.5">
                <label
                  htmlFor="login-email"
                  className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block"
                >
                  E-mail Administrativo
                </label>
                <div className="relative">
                  <input
                    id="login-email"
                    type="email"
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seu@magecomunicacao.com.br"
                    required
                    className="w-full bg-[#0B0F19]/60 border border-white/10 focus:border-blue-500/40 rounded-xl pl-10 pr-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition duration-200"
                  />
                  <Mail size={14} className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="login-password"
                  className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block"
                >
                  Senha de Acesso
                </label>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full bg-[#0B0F19]/60 border border-white/10 focus:border-blue-500/40 rounded-xl pl-10 pr-10 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition duration-200"
                  />
                  <Lock size={14} className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                    className="text-slate-400 hover:text-white absolute right-3.5 top-1/2 -translate-y-1/2 focus:outline-none cursor-pointer p-0.5 transition"
                  >
                    {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || cooldownRemaining > 0}
                className="w-full py-3 bg-blue-500/15 hover:bg-blue-500/25 border border-blue-500/30 hover:border-blue-500/50 text-blue-200 rounded-xl text-xs font-semibold tracking-wider transition duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(59,130,246,0.1)] disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-blue-500/20 border-t-blue-300 rounded-full animate-spin" />
                ) : cooldownRemaining > 0 ? (
                  `AGUARDE ${cooldownRemaining}s`
                ) : (
                  'ENTRAR NO MAGE STUDIO'
                )}
              </button>
            </form>
          )}
        </div>

        <div className="text-center mt-6">
          <p className="text-[10px] text-slate-400 font-mono">
            MAGE © {new Date().getFullYear()} • Gestão Interna Protegida
          </p>
        </div>
      </div>
    </div>
  );
}
