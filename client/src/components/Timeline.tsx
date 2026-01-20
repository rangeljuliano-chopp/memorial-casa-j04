import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Clock, AlertCircle } from "lucide-react";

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
}

interface TimelineProps {
  phases: TimelinePhase[];
}

export function Timeline({ phases }: TimelineProps) {
  const totalDays = Math.max(...phases.map(p => p.startDay + p.daysEstimated));
  const maxDays = Math.ceil(totalDays / 10) * 10; // Round up to nearest 10

  return (
    <div className="space-y-8">
      {/* Timeline Header */}
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-foreground">Cronograma da Obra</h2>
        <p className="text-muted-foreground">
          Duração total estimada: <span className="font-semibold">{totalDays} dias</span> (~{Math.ceil(totalDays / 30)} meses)
        </p>
      </div>

      {/* Visual Timeline */}
      <div className="space-y-6">
        {phases.map((phase) => (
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
              <div className="text-right">
                <p className="font-semibold text-foreground">{phase.daysEstimated} dias</p>
                <p className="text-xs text-muted-foreground">Dias {phase.startDay + 1}-{phase.startDay + phase.daysEstimated}</p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="relative h-8 bg-muted rounded-lg overflow-hidden">
              <div
                className={`h-full rounded-lg transition-all duration-500 flex items-center justify-center ${phase.color}`}
                style={{
                  width: `${(phase.daysEstimated / maxDays) * 100}%`,
                  marginLeft: `${(phase.startDay / maxDays) * 100}%`,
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
                {phase.tasks.map((task, index) => (
                  <div key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-primary mt-1">•</span>
                    <span>{task}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Timeline Summary */}
      <Card className="bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg">Informações Importantes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>
            <span className="font-semibold text-foreground">Duração Total:</span> Aproximadamente {Math.ceil(totalDays / 30)} meses (dependendo de fatores externos)
          </p>
          <p>
            <span className="font-semibold text-foreground">Prazos Estimados:</span> Os prazos são baseados em condições normais de trabalho. Chuva, falta de materiais ou outros imprevistos podem afetar o cronograma.
          </p>
          <p>
            <span className="font-semibold text-foreground">Sequência:</span> As etapas devem ser executadas na ordem apresentada, pois cada uma depende da conclusão da anterior.
          </p>
          <p>
            <span className="font-semibold text-foreground">Reserva:</span> Recomenda-se adicionar 10-15% ao prazo total como margem de segurança.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
