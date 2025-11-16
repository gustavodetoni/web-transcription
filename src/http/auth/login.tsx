import { useMutation } from "@tanstack/react-query";

import { env } from "@/infra/env/env";

export function useLogin() {
  return useMutation({
    mutationFn: async ({
      email,
      password,
    }: {
      email: string;
      password: string;
    }) => {
      const response = await fetch(`${env.VITE_API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      if (!response.ok) {
        throw new Error("Erro ao autenticar usuário");
      }

      const data = await response.json();

      document.cookie = `${env.VITE_JWT_NAME}=${data.accessToken}; Path=/; Max-Age=${60 * 60 * 24 * 7}; SameSite=Lax; Secure`;
    },
  });
}
