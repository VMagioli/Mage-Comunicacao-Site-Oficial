import { NextResponse } from 'next/server';
import { z } from 'zod';

const PROJECT_TYPE_LABELS: Record<string, string> = {
  web: 'Sites e Tecnologia',
  branding: 'Comunicação e Conteúdo',
  commercial: 'Comercial',
  management: 'Gestão',
  other: 'Outro',
};

const ServerContactSchema = z.object({
  name: z.string().trim().min(2, 'Informe seu nome.').max(120),
  email: z.string().trim().email('E-mail inválido.').max(254),
  phone: z
    .string()
    .transform((v) => v.replace(/\D/g, ''))
    .refine((v) => v.length >= 10 && v.length <= 15, 'Telefone deve ter entre 10 e 15 dígitos.'),
  projectType: z.string().trim().max(60).optional().default('other'),
  budget: z.string().trim().max(60).optional().default('Não informado'),
  message: z.string().trim().min(10, 'Descreva seu projeto (mínimo 10 caracteres).').max(3000),
  website: z.string().optional(), // honeypot anti-spam
});

// Rate limit leve em memória por instância (máx. 5 envios a cada 10 min por IP)
const ipHits = new Map<string, { count: number; resetAt: number }>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_MAX) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown';

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Muitas tentativas em sequência. Aguarde alguns minutos ou fale pelo WhatsApp.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = ServerContactSchema.safeParse(body);

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || 'Dados inválidos.';
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    // Se o honeypot invisível vier preenchido, descarta silenciosamente (bot)
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json({ success: true });
    }

    const { name, email, phone, projectType, budget, message } = parsed.data;
    const projectTypeLabel = PROJECT_TYPE_LABELS[projectType] || projectType || 'Outro';
    const webhookUrl = process.env.CONTACT_FORM_WEBHOOK_URL;

    if (!webhookUrl) {
      console.warn('⚠️ CONTACT_FORM_WEBHOOK_URL não configurada.');
      return NextResponse.json({
        success: true,
        message: 'Lead recebido com sucesso (modo de simulação local).',
      });
    }

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nome: name,
        email,
        whatsapp: phone,
        tipoDeProjeto: projectTypeLabel,
        estimativaDeInvestimento: budget,
        mensagem: message,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Erro de resposta do Google Web App:', errorText);
      return NextResponse.json(
        { error: 'Não foi possível registrar automaticamente. Tente novamente ou envie pelo WhatsApp.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('🚨 Erro ao salvar contato:', error);
    return NextResponse.json(
      { error: 'Erro temporário ao enviar sua mensagem. Tente novamente ou fale pelo WhatsApp.' },
      { status: 500 }
    );
  }
}
