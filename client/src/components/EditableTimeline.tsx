import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, AlertCircle, Edit2, Save, X, Download } from "lucide-react";

interface TimelinePhase {
  id: string;
  title: string;
  description: string;
  duration: string;
  daysEstimated: number;
  startDay: number;
  status: "completed" | "in-progress" | "pending";
  tasks: string[];
  color: string;
  notes?: string;
}

interface EditableTimelineProps {
  initialPhases: TimelinePhase[];
}

export function EditableTimeline({ initialPhases }: EditableTimelineProps) {
  const [phases, setPhases] = useState<TimelinePhase[]>(initialPhases);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Partial<TimelinePhase>>({});

  const totalDays = phases.reduce((sum, p) => sum + p.daysEstimated, 0);
  const maxDays = Math.ceil(totalDays / 10) * 10;

  const handleEdit = (phase: TimelinePhase) => {
    setEditingId(phase.id);
    setEditValues({
      daysEstimated: phase.daysEstimated,
      notes: phase.notes || ""
    });
  };

  const handleSave = (phaseId: string) => {
    setPhases(phases.map(p => 
      p.id === phaseId 
        ? { ...p, daysEstimated: editValues.daysEstimated || p.daysEstimated, notes: editValues.notes }
        : p
    ));
    setEditingId(null);
    setEditValues({});
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditValues({});
  };

  const handleReset = () => {
    setPhases(initialPhases);
    setEditingId(null);
  };

  const handleDownload = () => {
    const cronograma = phases.map(p => ({
      Fase: p.title,
      Descrição: p.description,
      "Dias Estimados": p.daysEstimated,
      Notas: p.notes || "-"
    }));

    const csv = [
      ["CRONOGRAMA DA OBRA - CASA J-04"],
      ["Duração Total: " + totalDays + " dias (~" + Math.ceil(totalDays / 30) + " meses)"],
      [],
      ["Fase", "Descrição", "Dias Estimados", "Notas"],
      ...cronograma.map(c => [c.Fase, c.Descrição, c["Dias Estimados"], c.Notas])
    ]
      .map(row => row.map(cell => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cronograma-casa-j04.csv";
    a.click();
  };

  return (
    <div className="space-y-8">
      {/* Timeline Header */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Cronograma da Obra (Editável)</h2>
            <p className="text-muted-foreground">
              Duração total: <span className="font-semibold">{totalDays} dias</span> (~{Math.ceil(totalDays / 30)} meses)
            </p>
          </div>
          <div className="flex gap-2">
            <Button 
              onClick={handleDownload}
              variant="outline"
              size="sm"
              className="gap-2"
            >
              <Download size={16} />
              Baixar CSV
            </Button>
            <Button 
              onClick={handleReset}
              variant="outline"
              size="sm"
            >
              Resetar
            </Button>
          </div>
        </div>
      </div>

      {/* Timeline Phases */}
      <div className="space-y-6">
        {phases.map((phase, index) => {
          const isEditing = editingId === phase.id;
          const recalculatedStartDay = phases.slice(0, index).reduce((sum, p) => sum + p.daysEstimated, 0);

          return (
            <div key={phase.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {phase.status === "completed" && (
                    <CheckCircle2 className="text-green-600" size={24} />
                  )}
                  {phase.status === "in-progress" && (
                    <Clock className="text-blue-600 animate-spin" size={24} />
                  )}
                  {phase.status === "pending" && (
                    <AlertCircle className="text-gray-400" size={24} />
                  )}
                  <div>
                    <h3 className="font-semibold text-foreground">{phase.title}</h3>
                    <p className="text-sm text-muted-foreground">{phase.duration}</p>
                  </div>
                </div>
                {!isEditing && (
                  <Button
                    onClick={() => handleEdit(phase)}
                    variant="ghost"
                    size="sm"
                    className="gap-2"
                  >
                    <Edit2 size={16} />
                    Editar
                  </Button>
                )}
              </div>

              {/* Progress Bar */}
              <div className="relative h-8 bg-muted rounded-lg overflow-hidden">
                <div
                  className={`h-full rounded-lg transition-all duration-500 flex items-center justify-center ${phase.color}`}
                  style={{
                    width: `${(phase.daysEstimated / maxDays) * 100}%`,
                    marginLeft: `${(recalculatedStartDay / maxDays) * 100}%`,
                  }}
                >
                  {(phase.daysEstimated / maxDays) * 100 > 15 && (
                    <span className="text-xs font-semibold text-white">{phase.daysEstimated}d</span>
                  )}
                </div>
              </div>

              {/* Description and Tasks */}
              <div className="ml-9 space-y-2">
                <p className="text-sm text-muted-foreground">{phase.description}</p>
                <div className="space-y-1">
                  {phase.tasks.map((task, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-primary mt-1">•</span>
                      <span>{task}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Edit Mode */}
              {isEditing && (
                <Card className="ml-9 bg-blue-50 border-blue-200">
                  <CardContent className="pt-6 space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-foreground">
                        Dias Estimados
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={editValues.daysEstimated || phase.daysEstimated}
                        onChange={(e) => setEditValues({ ...editValues, daysEstimated: parseInt(e.target.value) || phase.daysEstimated })}
                        className="w-full px-3 py-2 border rounded-lg bg-white text-foreground"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-foreground">
                        Notas Personalizadas
                      </label>
                      <textarea
                        value={editValues.notes || phase.notes || ""}
                        onChange={(e) => setEditValues({ ...editValues, notes: e.target.value })}
                        placeholder="Adicione notas específicas para esta etapa..."
                        className="w-full px-3 py-2 border rounded-lg bg-white text-foreground h-24 resize-none"
                      />
                    </div>

                    <div className="flex gap-2 justify-end">
                      <Button
                        onClick={handleCancel}
                        variant="outline"
                        size="sm"
                        className="gap-2"
                      >
                        <X size={16} />
                        Cancelar
                      </Button>
                      <Button
                        onClick={() => handleSave(phase.id)}
                        size="sm"
                        className="gap-2"
                      >
                        <Save size={16} />
                        Salvar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Display Notes if Exists */}
              {!isEditing && phase.notes && (
                <div className="ml-9 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    <span className="font-semibold">Notas:</span> {phase.notes}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Summary Card */}
      <Card className="bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg">Resumo do Cronograma Personalizado</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>
            <span className="font-semibold text-foreground">Duração Total:</span> {totalDays} dias (~{Math.ceil(totalDays / 30)} meses)
          </p>
          <p>
            <span className="font-semibold text-foreground">Fases:</span> {phases.length}
          </p>
          <p>
            <span className="font-semibold text-foreground">Etapas com Notas:</span> {phases.filter(p => p.notes).length}
          </p>
          <div className="pt-3 border-t border-primary/20">
            <p className="text-xs text-muted-foreground">
              💡 Dica: Você pode editar os dias estimados de cada fase e adicionar notas personalizadas. 
              Use o botão "Baixar CSV" para exportar seu cronograma customizado.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
