import {
  differenceInHours,
  differenceInMinutes,
  differenceInSeconds,
  format,
} from "date-fns";
import { ptBR } from "date-fns/locale";

export function formatSeconds(seconds: number) {
  const h = Math.floor(seconds / 3600).toString();
  const m = Math.floor((seconds % 3600) / 60).toString();
  const s = Math.floor((seconds % 3600) % 60).toString();

  return `${h.padStart(2, "0")}:${m.padStart(2, "0")}:${s.padStart(2, "0")}`;
}

export function formatToDate(date: string | Date) {
  return new Date(date).toLocaleDateString("pt-BR");
}

export function formatTime(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDateForInput(date: Date | string) {
  const formated = typeof date === "string" ? new Date(date) : date;
  return formated.toISOString().split("T")[0];
}

export function formatDuration(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs
    .toString()
    .padStart(2, "0")}`;
}

export function formatTimeDuration(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}

export function formatPhone(phone: string) {
  if (phone.length >= 11) {
    const number = phone.slice(2);
    return `(${number.slice(0, 2)}) ${number.slice(2, 7)}-${number.slice(7)}`;
  }
  return phone;
}

export const convertToBRL = (value: number | string) => {
  const numberValue = typeof value === "string" ? parseFloat(value) : value;
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(numberValue);
};

export function truncateText(text: string, maxLength: number): string {
  if (!text) {
    return "";
  }

  if (text.length <= maxLength) {
    return text;
  }

  return text.slice(0, maxLength) + "...";
}

export function formatRelativeTime(date: string | Date): string {
  const target = new Date(date);
  const now = new Date();

  const sec = differenceInSeconds(now, target);
  const min = differenceInMinutes(now, target);
  const hrs = differenceInHours(now, target);

  if (sec < 10) {
    return "agora";
  }
  if (sec < 60) {
    return `${sec}s atrás`;
  }
  if (min < 60) {
    const unit = min === 1 ? "minuto" : "minutos";
    return `${min} ${unit} atrás`;
  }

  if (hrs < 12) {
    const unit = hrs === 1 ? "hora" : "horas";
    return `${hrs} ${unit} atrás`;
  }
  if (hrs < 24) {
    return `hoje às ${format(target, "HH:mm")}`;
  }
  if (hrs < 48) {
    return `ontem às ${format(target, "HH:mm")}`;
  }

  return format(target, "dd/MM/yyyy 'às' HH:mm", { locale: ptBR });
}
