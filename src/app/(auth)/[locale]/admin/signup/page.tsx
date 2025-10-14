"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/shadcn/button";
import { toast } from "sonner";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");

  async function handleRegister(e: React.FormEvent) {
    if (password !== confirmPassword) {
      toast.error("As senhas não coincidem!");
      setLoading(false);
      return;
    }

    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Erro ao criar conta.");
        return;
      }

      toast.success("Conta criada com sucesso!");
      setTimeout(() => router.push("/pt/admin/login"), 1500);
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

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <div>
            <div className="block text-sm font-semibold text-gray-700 mb-1">
              Nome completo
            </div>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-gray-300 rounded-lg w-full p-2 focus:ring-2 focus:ring-blue-600 outline-none"
              placeholder="Seu nome"
            />
          </div>

          <div>
            <div className="block text-sm font-semibold text-gray-700 mb-1">
              E-mail
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-gray-300 rounded-lg w-full p-2 focus:ring-2 focus:ring-blue-600 outline-none"
              placeholder="seu@email.com"
            />
          </div>

          <div>
            <div className="block text-sm font-semibold text-gray-700 mb-1">
              Senha
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-gray-300 rounded-lg w-full p-2 focus:ring-2 focus:ring-blue-600 outline-none"
              placeholder="Escreva sua senha"
            />
          </div>
          <div>
            <div className="block text-sm font-semibold text-gray-700 mb-1">
              Confirmar senha
            </div>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="border border-gray-300 rounded-lg w-full p-2 focus:ring-2 focus:ring-blue-600 outline-none"
              placeholder="Repita a senha"
            />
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
