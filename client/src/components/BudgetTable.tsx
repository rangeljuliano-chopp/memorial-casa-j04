import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface BudgetItem {
  id: string;
  service: string;
  material: string;
  estimatedCost: number;
}

interface BudgetTableProps {
  items: BudgetItem[];
  title: string;
}

export function BudgetTable({ items, title }: BudgetTableProps) {
  const [actualCosts, setActualCosts] = useState<Record<string, number>>({});
  const [estimatedCosts, setEstimatedCosts] = useState<Record<string, number>>(
    items.reduce((acc, item) => ({ ...acc, [item.id]: item.estimatedCost }), {})
  );

  const handleCostChange = (id: string, value: string) => {
    const numValue = parseFloat(value) || 0;
    setActualCosts(prev => ({
      ...prev,
      [id]: numValue
    }));
  };

  const handleEstimatedChange = (id: string, value: string) => {
    const numValue = parseFloat(value) || 0;
    setEstimatedCosts(prev => ({
      ...prev,
      [id]: numValue
    }));
  };

  const totalEstimated = Object.values(estimatedCosts).reduce((sum, val) => sum + val, 0);
  const totalActual = Object.values(actualCosts).reduce((sum, val) => sum + val, 0);
  const difference = totalEstimated - totalActual;

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-base text-foreground">{title}</h3>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="font-semibold">Serviço (Mão de Obra)</TableHead>
              <TableHead className="font-semibold">Material</TableHead>
              <TableHead className="text-right font-semibold">Custo Estimado</TableHead>
              <TableHead className="text-right font-semibold">Gasto Real</TableHead>
              <TableHead className="text-right font-semibold">Diferença</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => {
              const actual = actualCosts[item.id] || 0;
              const diff = item.estimatedCost - actual;
              return (
                <TableRow key={item.id} className="hover:bg-muted/30">
                  <TableCell className="text-sm">{item.service}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{item.material}</TableCell>
                  <TableCell className="text-right">
                    <Input
                      type="number"
                      placeholder="0"
                      value={estimatedCosts[item.id] || ''}
                      onChange={(e) => handleEstimatedChange(item.id, e.target.value)}
                      className="w-24 text-right text-sm"
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <Input
                      type="number"
                      placeholder="0"
                      value={actual || ''}
                      onChange={(e) => handleCostChange(item.id, e.target.value)}
                      className="w-24 text-right text-sm"
                    />
                  </TableCell>
                  <TableCell className={`text-right text-sm font-medium ${diff >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    R$ {diff.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
      <div className="bg-muted/50 p-4 rounded-lg space-y-2">
        <div className="flex justify-between text-sm">
          <span className="font-medium">Total Estimado:</span>
          <span className="font-semibold">R$ {totalEstimated.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="font-medium">Total Gasto Real:</span>
          <span className="font-semibold">R$ {totalActual.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
        </div>
        <div className={`flex justify-between text-sm font-semibold pt-2 border-t ${difference >= 0 ? 'text-green-600' : 'text-red-600'}`}>
          <span>Saldo Restante:</span>
          <span>R$ {difference.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
        </div>
      </div>
    </div>
  );
}
