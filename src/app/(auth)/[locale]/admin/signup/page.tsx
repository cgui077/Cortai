"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/shadcn/button";
import { toast } from "sonner";

function evaluatePassword(pw: string) {
  const length = pw.length >= 8;
  const upper = /[A-Z]/.test(pw);
  const lower = /[a-z]/.test(pw);
  const number = /[0-9]/.test(pw);
  const special = /[^A-Za-z0-9]/.test(pw);

  const passed = [length, upper, lower, number].filter(Boolean).length;
  const score = passed + (special ? 1 : 0);
  const isStrong = passed >= 3 && length;

  return { score, isStrong };
}

function isValidEmail(email: string) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

export default function SignupPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [confirmTouched, setConfirmTouched] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const { score, isStrong } = useMemo(
    () => evaluatePassword(password),
    [password]
  );

  const confirmMismatch =
    confirmTouched &&
    confirmPassword.length > 0 &&
    password !== confirmPassword;

  const strengthLabels = ["Muito fraca", "Fraca", "Ok", "Boa", "Ótima"];
  const strengthPct = (score / 5) * 100;

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();

    const newErrors: typeof errors = {};

    if (!name.trim()) newErrors.name = "Campo obrigatório.";
    if (!email.trim()) newErrors.email = "Campo obrigatório.";
    else if (!isValidEmail(email)) newErrors.email = "E-mail inválido.";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;
    if (password !== confirmPassword) {
      toast.error("As senhas não coincidem!");
      return;
    }
    if (!isStrong) {
      toast.error(
        "A senha precisa ser mais forte (mínimo 8 caracteres, com maiúscula, minúscula e número)."
      );
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.error?.includes("já está cadastrado")) {
          setErrors({ email: "Este e-mail já está cadastrado." });
        }
        toast.error(data.error || "Erro ao criar conta.");
        return;
      }

      toast.success("Conta criada com sucesso!");
      setTimeout(() => router.push("/pt/admin/login"), 1200);
    } catch (error) {
      console.error(error);
      toast.error("Erro ao criar conta. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-sm p-8">
        <div className="text-center mb-6">
          <div className="text-2xl font-bold text-gray-800">
            ✂️ CortaAí <span className="text-blue-600">Cadastro</span>
          </div>
          <div className="text-gray-500 text-sm mt-1">Crie sua conta agora</div>
        </div>

        <form
          onSubmit={handleRegister}
          className="flex flex-col gap-4"
          noValidate
        >
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Nome completo
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              className={`border rounded-lg w-full p-2 focus:ring-2 outline-none ${
                errors.name
                  ? "border-red-400 focus:ring-red-500"
                  : "border-gray-300 focus:ring-blue-600"
              }`}
              placeholder="Seu nome"
            />
            {errors.name && (
              <p className="text-xs text-red-600 mt-1">{errors.name}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              E-mail
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              className={`border rounded-lg w-full p-2 focus:ring-2 outline-none ${
                errors.email
                  ? "border-red-400 focus:ring-red-500"
                  : "border-gray-300 focus:ring-blue-600"
              }`}
              placeholder="seu@email.com"
            />
            {errors.email && (
              <p className="text-xs text-red-600 mt-1">{errors.email}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Senha
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-gray-300 rounded-lg w-full p-2 focus:ring-2 focus:ring-blue-600 outline-none"
              placeholder="Mín. 8 caracteres"
            />
            {password.length > 0 && (
              <div className="mt-2 transition-all duration-300">
                <div className="h-2 w-full bg-gray-200 rounded overflow-hidden">
                  <div
                    className="h-2 transition-all duration-500 ease-in-out"
                    style={{
                      width: `${strengthPct}%`,
                      background:
                        score <= 2
                          ? "#ef4444"
                          : score === 3
                          ? "#f59e0b"
                          : score === 4
                          ? "#3b82f6"
                          : "#22c55e",
                    }}
                  />
                </div>
                <div className="text-xs text-gray-600 mt-1">
                  Força da senha:{" "}
                  <span className="font-medium">
                    {strengthLabels[Math.max(0, score - 1)] || "Muito fraca"}
                  </span>
                </div>
              </div>
            )}
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Confirmar senha
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              onBlur={() => setConfirmTouched(true)}
              className={`border rounded-lg w-full p-2 focus:ring-2 outline-none ${
                confirmMismatch
                  ? "border-red-400 focus:ring-red-500"
                  : "border-gray-300 focus:ring-blue-600"
              }`}
              placeholder="Repita a senha"
            />
            {confirmMismatch && (
              <p className="mt-1 text-xs text-red-600">
                As senhas não coincidem.
              </p>
            )}
          </div>
          <Button
            type="submit"
            variant="primary"
            size="md"
            className="mt-2 w-full"
            disabled={loading}
          >
            {loading ? "Cadastrando..." : "Cadastrar"}
          </Button>

          <div
            onClick={() => router.push("/pt/admin/login")}
            className="text-sm text-blue-600 text-center hover:underline cursor-pointer"
          >
            Já tem uma conta? Faça login
          </div>
        </form>

        <div className="text-center text-xs text-gray-400 mt-8">
          © 2025 CortaAí. Todos os direitos reservados.
        </div>
      </div>
    </div>
  );
}
