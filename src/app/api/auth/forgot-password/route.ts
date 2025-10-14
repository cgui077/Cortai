import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { randomBytes } from "crypto";

export async function POST(req: Request) {
  const { email } = await req.json();

  const user = await db.user.findUnique({ where: { email } });
  if (!user)
    return NextResponse.json(
      { error: "E-mail não encontrado." },
      { status: 404 }
    );

  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

  await db.passwordResetToken.create({
    data: { email, token, expiresAt },
  });

  const resetLink = `${process.env.NEXTAUTH_URL}/reset-password?token=${token}`;
  console.log("🔗 Link de redefinição:", resetLink);

  return NextResponse.json({ message: "E-mail enviado com sucesso." });
}
