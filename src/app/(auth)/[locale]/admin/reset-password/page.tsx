"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirm) {
      setMessage("As senhas não coincidem!");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(true);
        setMessage("Senha alterada com sucesso!");
      } else {
        setMessage(data.error || "Erro ao redefinir senha.");
      }
    } catch (error) {
      setMessage("Erro ao conectar com o servidor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0F172A]">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-sm p-8">
        <h1 className="text-2xl font-bold mb-4 text-center text-gray-800">
          Redefinir senha
        </h1>

        {!success ? (
          <>
            <form onSubmit={handleReset} className="flex flex-col gap-3">
              <input
                type="password"
                placeholder="Nova senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border border-gray-300 rounded-lg p-2"
                required
              />
              <input
                type="password"
                placeholder="Confirmar nova senha"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="border border-gray-300 rounded-lg p-2"
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 text-white rounded-lg p-2 hover:bg-blue-700 transition-all"
              >
                {loading ? "Alterando..." : "Alterar senha"}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center">
            <p className="text-green-600 font-medium mb-4">
              {message || "Senha redefinida com sucesso!"}
            </p>
            <button
              onClick={() => router.push("/pt/admin/login")}
              className="bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700 transition-all"
            >
              Voltar para login
            </button>
          </div>
        )}

        {!success && (
          <p className="text-center text-sm text-gray-600 mt-3">{message}</p>
        )}
      </div>
    </div>
  );
}
