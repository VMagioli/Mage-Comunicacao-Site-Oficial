"use client";

import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Smartphone,
  CheckCircle2,
  Loader2,
  Copy,
  Check,
  Trash2,
  Lock,
} from 'lucide-react';
import { createClient } from '@/lib/supabase-client';

interface AdminSecurityPanelProps {
  userEmail: string;
}

interface TotpFactor {
  id: string;
  friendly_name?: string;
  status: string;
}

export function AdminSecurityPanel({ userEmail }: AdminSecurityPanelProps) {
  const [loading, setLoading] = useState(true);
  const [factors, setFactors] = useState<TotpFactor[]>([]);
  const [enrolling, setEnrolling] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [removing, setRemoving] = useState(false);

  const [pendingFactorId, setPendingFactorId] = useState<string | null>(null);
  const [qrCodeSvg, setQrCodeSvg] = useState<string | null>(null);
  const [manualSecret, setManualSecret] = useState<string | null>(null);
  const [code, setCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const loadFactors = async () => {
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase.auth.mfa.listFactors();
    setFactors((data?.totp as TotpFactor[]) ?? []);
    setLoading(false);
  };

  useEffect(() => {
    loadFactors();
  }, []);

  const verifiedFactor = factors.find((f) => f.status === 'verified');

  const handleStartEnroll = async () => {
    setEnrolling(true);
    setFeedback(null);

    const supabase = createClient();
    // Limpa fatores não verificados anteriores para evitar conflito
    const unverified = factors.filter((f) => f.status !== 'verified');
    for (const f of unverified) {
      await supabase.auth.mfa.unenroll({ factorId: f.id });
    }

    const { data, error } = await supabase.auth.mfa.enroll({
      factorType: 'totp',
      friendlyName: 'MAGE Studio Authenticator',
    });

    setEnrolling(false);

    if (error || !data) {
      setFeedback({
        type: 'error',
        message: error?.message || 'Não foi possível gerar o QR Code de 2FA.',
      });
      return;
    }

    setPendingFactorId(data.id);
    setQrCodeSvg(data.totp.qr_code);
    setManualSecret(data.totp.secret);
    setCode('');
  };

  const handleConfirmEnroll = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingFactorId || code.trim().length < 6) return;

    setVerifying(true);
    setFeedback(null);

    const supabase = createClient();
    const { data: challenge, error: chErr } = await supabase.auth.mfa.challenge({
      factorId: pendingFactorId,
    });

    if (chErr || !challenge) {
      setFeedback({ type: 'error', message: 'Erro ao iniciar desafio 2FA. Tente novamente.' });
      setVerifying(false);
      return;
    }

    const { error: verErr } = await supabase.auth.mfa.verify({
      factorId: pendingFactorId,
      challengeId: challenge.id,
      code: code.trim(),
    });

    setVerifying(false);

    if (verErr) {
      setFeedback({ type: 'error', message: 'Código inválido ou expirado. Confira no seu aplicativo.' });
      setCode('');
      return;
    }

    setPendingFactorId(null);
    setQrCodeSvg(null);
    setManualSecret(null);
    setCode('');
    setFeedback({
      type: 'success',
      message: 'Autenticação em 2 Fatores (2FA) ativada com sucesso! Nos próximos logins será pedido o código de 6 dígitos.',
    });
    await loadFactors();
  };

  const handleDisableMfa = async (factorId: string) => {
    if (!window.confirm('Tem certeza que deseja desativar a autenticação em 2 fatores (2FA)?')) {
      return;
    }
    setRemoving(true);
    setFeedback(null);

    const supabase = createClient();
    const { error } = await supabase.auth.mfa.unenroll({ factorId });
    setRemoving(false);

    if (error) {
      setFeedback({ type: 'error', message: error.message || 'Erro ao desativar 2FA.' });
      return;
    }

    setFeedback({ type: 'success', message: '2FA desativado nesta conta.' });
    await loadFactors();
  };

  const handleCopySecret = async () => {
    if (!manualSecret) return;
    await navigator.clipboard.writeText(manualSecret);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
          Segurança da Conta (2FA)
        </h1>
        <p className="text-sm text-slate-400 font-light mt-1">
          Configure a autenticação em dois fatores (Google Authenticator / Authy) e confira as camadas ativas do MAGE Studio.
        </p>
      </div>

      {feedback && (
        <div
          className={`p-4 rounded-xl text-xs sm:text-sm border ${
            feedback.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
              : 'bg-red-500/10 border-red-500/25 text-red-300'
          }`}
        >
          {feedback.message}
        </div>
      )}

      {/* Session Security Summary */}
      <div className="bg-[#111923]/60 border border-white/5 rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/25 text-blue-400 flex items-center justify-center">
            <Lock size={18} />
          </div>
          <div>
            <h2 className="text-base font-medium text-white">Proteções de Sessão Ativas</h2>
            <p className="text-xs text-slate-400 font-mono">{userEmail}</p>
          </div>
        </div>

        <ul className="space-y-2 text-xs sm:text-sm text-slate-300 font-light">
          <li className="flex items-center gap-2">
            <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
            <span>Sessão volátil: encerrada automaticamente ao fechar o navegador.</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
            <span>Bloqueio anti-força-bruta: cooldown de 60 segundos após 5 falhas no login.</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
            <span>Logout global: o botão Sair invalida todos os dispositivos conectados.</span>
          </li>
        </ul>
      </div>

      {/* 2FA TOTP Card */}
      <div className="bg-[#111923]/60 border border-white/5 rounded-2xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div
              className={`w-11 h-11 rounded-xl border flex items-center justify-center ${
                verifiedFactor
                  ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400'
                  : 'bg-amber-500/10 border-amber-500/25 text-amber-400'
              }`}
            >
              {verifiedFactor ? <ShieldCheck size={20} /> : <ShieldAlert size={20} />}
            </div>
            <div>
              <h2 className="text-base font-medium text-white">
                Autenticação em Dois Fatores (TOTP)
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {loading
                  ? 'Verificando status...'
                  : verifiedFactor
                  ? 'Ativado — código de 6 dígitos exigido a cada login.'
                  : 'Opcional até você ativar. Recomendado para máxima proteção.'}
              </p>
            </div>
          </div>

          {!loading && verifiedFactor && (
            <button
              type="button"
              disabled={removing}
              onClick={() => handleDisableMfa(verifiedFactor.id)}
              className="px-3.5 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/25 text-red-300 text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50 shrink-0"
            >
              {removing ? <Loader2 size={13} className="animate-spin" /> : <Trash2 size={13} />}
              Desativar 2FA
            </button>
          )}
        </div>

        {!loading && !verifiedFactor && !qrCodeSvg && (
          <div className="space-y-4">
            <p className="text-sm text-slate-300 font-light leading-relaxed">
              Use o <strong>Google Authenticator</strong>, <strong>Authy</strong> ou <strong>1Password</strong> no seu celular para gerar códigos temporários de 6 dígitos ao entrar no MAGE Studio.
            </p>
            <button
              type="button"
              disabled={enrolling}
              onClick={handleStartEnroll}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 text-white text-sm font-medium inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {enrolling ? <Loader2 size={15} className="animate-spin" /> : <Smartphone size={16} />}
              Ativar 2FA agora
            </button>
          </div>
        )}

        {qrCodeSvg && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="bg-white rounded-2xl p-4 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={qrCodeSvg}
                alt="QR Code para aplicativo autenticador"
                className="w-52 h-52"
              />
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono uppercase text-slate-400 block">
                  1. Escaneie o QR Code ou copie a chave
                </span>
                {manualSecret && (
                  <div className="flex items-center gap-2 bg-[#0B0F19] border border-white/10 rounded-xl px-3 py-2">
                    <code className="text-xs font-mono text-blue-300 break-all flex-1">
                      {manualSecret}
                    </code>
                    <button
                      type="button"
                      onClick={handleCopySecret}
                      aria-label="Copiar chave secreta"
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 cursor-pointer shrink-0"
                    >
                      {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                    </button>
                  </div>
                )}
              </div>

              <form onSubmit={handleConfirmEnroll} className="space-y-3">
                <label
                  htmlFor="enroll-totp-code"
                  className="text-[11px] font-mono uppercase text-slate-400 block"
                >
                  2. Digite o código de 6 dígitos gerado
                </label>
                <input
                  id="enroll-totp-code"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="000000"
                  required
                  className="w-full bg-[#0B0F19] border border-white/10 focus:border-blue-500/50 rounded-xl px-4 py-3 text-center font-mono text-lg tracking-[0.4em] text-white outline-none"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    disabled={verifying || code.length < 6}
                    className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer disabled:opacity-50 inline-flex items-center justify-center gap-2"
                  >
                    {verifying && <Loader2 size={14} className="animate-spin" />}
                    Confirmar e Ativar 2FA
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setQrCodeSvg(null);
                      setManualSecret(null);
                      setPendingFactorId(null);
                    }}
                    className="px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
