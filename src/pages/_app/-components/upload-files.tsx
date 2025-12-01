import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useUploadingAudios } from "@/http/transcription/upload-files";
import { toast } from "sonner";
import { UploadIcon } from "lucide-react";

export default function UploadingButton({ squadId }: { squadId: string }) {
  const [files, setFiles] = useState<File[]>([]);
  const [open, setOpen] = useState(false);

  const { mutateAsync: uploadMutation, isPending } =
    useUploadingAudios(squadId);

  function handleSelectFiles(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files) return;
    setFiles(Array.from(e.target.files));
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    if (!e.dataTransfer.files) return;
    setFiles(Array.from(e.dataTransfer.files));
  }

  async function handleUpload() {
    if (files.length === 0) {
      toast.warning("Nenhum arquivo selecionado ");
      return;
    }
    try {
      await uploadMutation(files);
      setFiles([]);
      setOpen(false);
      toast.success("Upload concluído com sucesso");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Erro ao fazer uploading dos arquivos",
      );
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="secondary">
          <UploadIcon className="h-4 w-4" />
          Upload
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Enviar arquivos</DialogTitle>
        </DialogHeader>

        <div
          className="border border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-accent"
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
        >
          <p className="mb-2 text-sm">Arraste os arquivos aqui</p>
          <p className="text-xs">ou clique abaixo</p>

          <input
            type="file"
            multiple
            className="hidden"
            accept="audio/*,.mp3,.mp4,.wav"
            id="fileInput"
            onChange={handleSelectFiles}
          />

          <Button
            className="mt-4"
            variant="ghost"
            onClick={() => document.getElementById("fileInput")?.click()}
          >
            Selecionar arquivos
          </Button>
        </div>

        {files.length > 0 && (
          <div className="mt-4 text-sm">
            <strong>Arquivos selecionados:</strong>
            <ul className="mt-2 list-disc pl-5 text-muted-foreground">
              {files.map((f) => (
                <li key={f.name}>{f.name}</li>
              ))}
            </ul>
          </div>
        )}

        <Button
          className="w-full mt-6"
          disabled={isPending}
          onClick={handleUpload}
        >
          {isPending ? "Enviando..." : "Confirmar envio"}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
