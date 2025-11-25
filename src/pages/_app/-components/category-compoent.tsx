import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Pencil, Trash2, Plus, BookPlus } from "lucide-react";
import { useFetchCategory } from "@/http/category/fetch-category";
import { useCreateCategory } from "@/http/category/create-category";
import { useEditCategory } from "@/http/category/edit-category";
import { useDeleteCategory } from "@/http/category/delete-category";
import { toast } from "sonner";
import { Textarea } from "@/components/ui/textarea";

export default function CategoryComponent({ squadId }: { squadId: string }) {
  const { data: categories } = useFetchCategory(squadId);

  const { mutateAsync: createCategory } = useCreateCategory();
  const { mutateAsync: editCategory } = useEditCategory();
  const { mutateAsync: deleteCategory } = useDeleteCategory();

  const [openCreate, setOpenCreate] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [editingData, setEditingData] = useState<{
    id: string;
    name: string;
    description?: string;
  } | null>(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleCreate = async ({
    name,
    description,
    squadId,
  }: {
    name: string;
    description: string;
    squadId: string;
  }) => {
    try {
      await createCategory({ name, description, squadId });

      toast.success("Categoria criada com sucesso");
      setName("");
      setDescription("");
      setOpenCreate(false);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Erro ao criar categoria",
      );
    }
  };

  const handleEdit = async ({
    name,
    description,
  }: {
    name: string;
    description: string;
  }) => {
    try {
      if (!editingData) return;

      await editCategory({ id: editingData.id, name, description });
      toast.success("Categoria atualizada");
      setOpenEdit(false);
      setEditingData(null);
      setName("");
      setDescription("");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Erro ao editar categoria",
      );
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteCategory(id);
      toast.success("Categoria excluída");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erro ao excluir");
    }
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="cursor-pointer">
          <BookPlus className="h-4 w-4" />
          Categorias
        </Button>
      </SheetTrigger>

      <SheetContent className="min-w-2xl p-0">
        <SheetHeader className="p-4 border-b">
          <SheetTitle>Categorias</SheetTitle>
        </SheetHeader>

        <div className="p-4 flex justify-end">
          <Button
            size="sm"
            onClick={() => {
              setName("");
              setDescription("");
              setEditingData(null);
              setOpenCreate(true);
            }}
          >
            <Plus className="h-4 w-4 mr-2" /> Nova categoria
          </Button>
        </div>

        <ScrollArea className="h-[80vh] px-4 pb-4">
          <div className="flex flex-col gap-4">
            {categories?.map((cat) => (
              <div
                key={cat.id}
                className="border rounded-lg p-4 flex justify-between items-center"
              >
                <div className="flex flex-col">
                  <span className="font-medium">{cat.name}</span>
                  <span className="text-sm text-muted-foreground">
                    {cat.description || "Sem descrição"}
                  </span>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      setEditingData(cat);
                      setName(cat.name);
                      setDescription(cat.description ?? "");
                      setOpenEdit(true);
                    }}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(cat.id)}
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        <Dialog open={openCreate} onOpenChange={setOpenCreate}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Criar categoria</DialogTitle>
            </DialogHeader>

            <div className="flex flex-col gap-4">
              <div className="space-y-3">
                <Label>Nome</Label>
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="space-y-3">
                <Label>Descrição</Label>

                <p className="text-xs text-muted-foreground">
                  Use este campo para explicar como a IA deve identificar quando
                  um áudio pertence a esta categoria. Uma boa descrição melhora
                  muito a precisão.
                </p>

                <Textarea
                  value={description}
                  maxLength={255}
                  className="resize-none h-32"
                  onChange={(e) => setDescription(e.target.value)}
                />

                <div className="text-right text-xs text-muted-foreground">
                  {description.length}/255 caracteres
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button
                onClick={() =>
                  handleCreate({
                    name,
                    description,
                    squadId,
                  })
                }
              >
                Criar
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={openEdit} onOpenChange={setOpenEdit}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Editar categoria</DialogTitle>
            </DialogHeader>

            <div className="flex flex-col gap-4">
              <div className="space-y-3">
                <Label>Nome</Label>
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="space-y-3">
                <Label>Descrição</Label>

                <p className="text-xs text-muted-foreground">
                  Esta descrição ajuda a IA a decidir quando uma transcrição
                  deve ser classificada nessa categoria. Mantenha claro e
                  objetivo.
                </p>

                <Textarea
                  value={description}
                  maxLength={255}
                  className="resize-none h-32"
                  onChange={(e) => setDescription(e.target.value)}
                />

                <div className="text-right text-xs text-muted-foreground">
                  {description.length}/255 caracteres
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button
                onClick={() =>
                  handleEdit({
                    name,
                    description,
                  })
                }
              >
                Salvar
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </SheetContent>
    </Sheet>
  );
}
