"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/shadcn/button";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { Separator } from "@radix-ui/react-separator";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await signIn("credentials", {
        redirect: false,
        email,
        password,
        callbackUrl: "/dashboard",
      });

      if (!res || res.error) {
        toast.error("Credenciais inválidas!");
        return;
      }

      toast.success("Login realizado com sucesso!");
      router.push("/dashboard");
    } catch (error) {
      console.error(error);
      toast.error("Erro ao fazer login. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-sm p-8">
        <div className="text-center mb-6">
          <div className="text-2xl font-bold text-gray-800">
            💈 CortaAí <span className="text-blue-600">Admin</span>
          </div>
          <div className="text-gray-500 text-sm mt-1">Acesse seu painel</div>
        </div>
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <div className="text-sm font-semibold text-gray-700">E-mail</div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-gray-300 rounded-lg w-full p-2 focus:ring-2 focus:ring-blue-600 outline-none"
              placeholder="Digite seu e-mail"
            />
          </div>
          <div className="flex flex-col gap-1">
            <div className="text-sm font-semibold text-gray-700">Senha</div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-gray-300 rounded-lg w-full p-2 focus:ring-2 focus:ring-blue-600 outline-none"
              placeholder="Escreva sua senha"
            />
          </div>
          <div className="text-center">
            <Link
              href="/pt/admin/forgot-password"
              className="text-sm text-blue-600 hover:underline"
            >
              Esqueceu a senha?
            </Link>
          </div>
          <Button
            type="submit"
            variant="primary"
            size="md"
            className="mt-2 w-full"
            disabled={loading}
          >
            {loading ? "Entrando..." : "Entrar"}
          </Button>
          <div className="relative my-4">
            <Separator />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2 text-xs text-gray-400">
              ou
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <Button
              variant="outline"
              className="w-full flex items-center justify-center gap-2"
              onClick={() => signIn("google")}
              type="button"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                className="w-4 h-4"
              />
              Entrar com Google
            </Button>
          </div>
          <div className="mt-4 text-sm text-center">
            <Link
              href="/pt/admin/signup"
              className="text-blue-600 hover:underline"
            >
              Criar nova conta
            </Link>
          </div>
        </form>
        <div className="text-center text-xs text-gray-400 mt-8">
          © 2025 CortaAí. Todos os direitos reservados.
        </div>
      </div>
    </div>
  );
}
