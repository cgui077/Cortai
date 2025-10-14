import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { randomBytes } from "crypto";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  const { email } = await req.json();
  const user = await db.user.findUnique({ where: { email } });
  if (!user)
    return NextResponse.json(
      { error: "E-mail não encontrado." },
      { status: 404 }
    );

  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

  await db.passwordResetToken.create({
    data: { email, token, expiresAt },
  });

  const resetLink = `${process.env.NEXTAUTH_URL}/pt/admin/reset-password?token=${token}`;
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: `"CortaAí" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: "Redefinição de senha - CortaAí",
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <h2 style="color: #2563eb;">Redefinição de senha</h2>
        <p>Olá, ${user.name || "usuário"} 👋</p>
        <p>Recebemos uma solicitação para redefinir sua senha.</p>
        <p>Clique no botão abaixo para criar uma nova senha:</p>
        <a href="${resetLink}" style="display:inline-block;padding:10px 18px;background-color:#2563eb;color:#fff;border-radius:8px;text-decoration:none;">Redefinir senha</a>
        <p style="margin-top:12px;">⚠️ Este link expira em 15 minutos.</p>
        <hr style="margin:20px 0;border:none;border-top:1px solid #ddd;">
        <p style="font-size:12px;color:#666;">Se você não solicitou isso, ignore este e-mail.</p>
      </div>
    `,
  });

  return NextResponse.json({
    message: "E-mail enviado com sucesso! Verifique sua caixa de entrada.",
  });
}
