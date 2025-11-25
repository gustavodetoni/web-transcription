import { env } from "../env/env";
import type { HttpAdapter } from "./http";

export class FetcherAdapter implements HttpAdapter {
  private host = env.VITE_API_URL;
  private headers = {};

  async get(
    input: string | URL | Request,
    init?: RequestInit | undefined,
  ): Promise<Response> {
    const url = `${this.host}/${input.toString().replace("/", "")}`;
    await this.setHeaders();

    return await fetch(url, {
      method: "GET",
      credentials: "include",
      headers: this.headers,
      ...init,
    });
  }

  async post(
    input: string | URL | Request,
    body: Record<string, unknown>,
    init?: RequestInit | undefined,
  ): Promise<Response> {
    const url = `${this.host}/${input.toString().replace("/", "")}`;
    await this.setHeaders();

    return await fetch(url, {
      method: "POST",
      headers: body instanceof FormData ? undefined : this.headers,
      credentials: "include",
      ...init,
      body: JSON.stringify(body),
    });
  }

  async put(
    input: string | URL | Request,
    body?: Record<string, unknown>,
    init?: RequestInit | undefined,
  ): Promise<Response> {
    const url = `${this.host}/${input.toString().replace("/", "")}`;
    await this.setHeaders();

    return await fetch(url, {
      method: "PUT",
      headers: this.headers,
      credentials: "include",
      ...init,
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  async delete(
    input: string | URL | Request,
    init?: RequestInit | undefined,
  ): Promise<Response> {
    const url = `${this.host}/${input.toString().replace("/", "")}`;
    await this.setHeaders();

    return await fetch(url, {
      method: "DELETE",
      headers: this.headers,
      credentials: "include",
      ...init,
    });
  }

  async path(
    input: string | URL | Request,
    body: Record<string, unknown>,
    init?: RequestInit | undefined,
  ): Promise<Response> {
    const url = `${this.host}/${input.toString().replace("/", "")}`;
    await this.setHeaders();

    return await fetch(url, {
      method: "PATCH",
      headers: this.headers,
      credentials: "include",
      ...init,
      body: JSON.stringify(body),
    });
  }

  async postFiles(
    input: string | URL | Request,
    formData: FormData,
    init?: RequestInit,
  ): Promise<Response> {
    const url = `${this.host}/${input.toString().replace("/", "")}`;
    await this.setHeaders();

    const headersWithoutContentType: Record<string, string> = {
      ...this.headers,
    };
    delete headersWithoutContentType["Content-Type"];

    return await fetch(url, {
      method: "POST",
      credentials: "include",
      headers: headersWithoutContentType,
      ...init,
      body: formData,
    });
  }

  async setHeaders() {
    const cookieStore = document.cookie.split("; ");
    const token = cookieStore
      .find((c) => c.startsWith(`${env.VITE_JWT_NAME}=`))
      ?.split("=")[1];

    if (token) {
      this.headers = {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      };
    } else {
      this.headers = {
        "Content-Type": "application/json",
        Accept: "application/json",
      };
    }
  }
}
