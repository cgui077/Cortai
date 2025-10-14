import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const { token, password } = await req.json();
    if (!token || !password) {
      return NextResponse.json(
        { error: "Token e senha são obrigatórios." },
        { status: 400 }
      );
    }

    const reset = await db.passwordResetToken.findUnique({ where: { token } });

    if (!reset) {
      return NextResponse.json(
        { error: "Token inválido ou não encontrado." },
        { status: 400 }
      );
    }

    if (reset.expiresAt < new Date()) {
      await db.passwordResetToken.delete({ where: { token } });
      return NextResponse.json({ error: "Token expirado." }, { status: 400 });
    }

    const hashed = await bcrypt.hash(password, 10);

    await db.user.update({
      where: { email: reset.email },
      data: { password: hashed },
    });

    await db.passwordResetToken.delete({ where: { token } });
    return NextResponse.json({
      success: true,
      message: "Senha redefinida com sucesso!",
    });
  } catch (error) {
    console.error("Erro ao redefinir senha:", error);
    return NextResponse.json(
      { error: "Erro interno ao redefinir senha." },
      { status: 500 }
    );
  }
}
