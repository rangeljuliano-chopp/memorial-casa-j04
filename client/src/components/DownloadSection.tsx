import { Download, FileText, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DownloadSection() {
  const handleDownload = (filename: string) => {
    const link = document.createElement("a");
    link.href = `/${filename}`;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="bg-white rounded-lg border border-border p-6 space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Download className="text-primary" size={20} />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Downloads</h3>
          <p className="text-xs text-muted-foreground">Acesse documentos do projeto</p>
        </div>
      </div>

      <div className="space-y-3">
        <button
          onClick={() => handleDownload("Memorial_Descritivo_Casa_J04.pdf")}
          className="w-full flex items-center gap-3 p-4 border border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-all group"
        >
          <div className="w-10 h-10 bg-primary/10 rounded flex items-center justify-center flex-shrink-0">
            <FileText className="text-primary" size={20} />
          </div>
          <div className="flex-1 text-left">
            <p className="font-medium text-sm text-foreground group-hover:text-primary transition-colors">
              Memorial Descritivo Completo
            </p>
            <p className="text-xs text-muted-foreground">PDF com todas as especificações técnicas</p>
          </div>
          <div className="flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="text-xs font-medium">Download</span>
            <Download size={16} />
          </div>
        </button>

        <div className="p-4 bg-primary/5 rounded-lg border border-primary/20 space-y-2">
          <div className="flex items-start gap-2">
            <CheckCircle className="text-primary flex-shrink-0 mt-0.5" size={16} />
            <div>
              <p className="text-xs font-medium text-foreground">Documento Profissional</p>
              <p className="text-xs text-muted-foreground">Inclui todas as etapas, materiais e cronograma</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle className="text-primary flex-shrink-0 mt-0.5" size={16} />
            <div>
              <p className="text-xs font-medium text-foreground">Pronto para Compartilhar</p>
              <p className="text-xs text-muted-foreground">Envie para fornecedores e equipe de obra</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle className="text-primary flex-shrink-0 mt-0.5" size={16} />
            <div>
              <p className="text-xs font-medium text-foreground">Atualizado Regularmente</p>
              <p className="text-xs text-muted-foreground">Sempre com as últimas especificações</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
