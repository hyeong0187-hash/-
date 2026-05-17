  import { SelectedAppliance } from '@/lib/calculator';
  import { Card, CardContent } from '@/components/ui/card';
  import { Input } from '@/components/ui/input';
  import { Button } from '@/components/ui/button';
  import { Minus, Plus, Trash2, Clock, Info } from 'lucide-react';
  
  interface Props {
    appliances: SelectedAppliance[];
    onUpdate: (id: string, updates: Partial<SelectedAppliance>) => void;
    onRemove: (id: string) => void;
  }
  
  export default function SelectedList({ appliances, onUpdate, onRemove }: Props) {
    if (appliances.length === 0) {
      return (
        <Card>
          <CardContent className="p-12 text-center text-muted-foreground flex flex-col items-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
              <Plus className="h-8 w-8 text-muted-foreground" />
            </div>
            <p>선택된 가전제품이 없습니다.</p>
            <p className="text-sm mt-1">위 목록에서 가전제품을 추가해주세요.</p>
          </CardContent>
        </Card>
      );
    }
  
    return (
      <div className="space-y-4">
        <h2 className="font-semibold text-lg">선택된 제품 ({appliances.length})</h2>
        <div className="space-y-3">
          {appliances.map(app => (
            <Card key={app.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-medium text-sm">{app.name}</h3>
                      <span className="text-xs px-2 py-0.5 bg-secondary text-secondary-foreground rounded-full">
                        {app.category}
                      </span>
                      {app.alwaysOn && (
                        <span className="inline-flex items-center gap-0.5 text-[10px] px-1.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 font-medium">
                          <Clock className="h-2.5 w-2.5" />
                          상시가동
                        </span>
                      )}
                    </div>
  
                    <div className="flex items-center gap-4 mt-3 flex-wrap">
                      <div className="space-y-1.5">
                        <label className="text-xs text-muted-foreground font-medium">소비전력 (W)</label>
                        <Input
                          type="number"
                          className="w-24 h-8 text-sm"
                          value={app.wattage}
                          onChange={e => onUpdate(app.id, { wattage: Number(e.target.value) || 0 })}
                          data-testid={`input-wattage-${app.id}`}
                        />
                      </div>
  
                      <div className="space-y-1.5">
                        <label className="text-xs text-muted-foreground font-medium">수량</label>
                        <div className="flex items-center border rounded-md h-8 w-24">
                          <button
                            className="flex-1 flex items-center justify-center hover:bg-muted text-muted-foreground disabled:opacity-50"
                            onClick={() => onUpdate(app.id, { quantity: Math.max(1, app.quantity - 1) })}
                            disabled={app.quantity <= 1}
                            data-testid={`btn-qty-dec-${app.id}`}
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-sm font-medium w-8 text-center" data-testid={`text-qty-${app.id}`}>
                            {app.quantity}
                          </span>
                          <button
                            className="flex-1 flex items-center justify-center hover:bg-muted text-muted-foreground"
                            onClick={() => onUpdate(app.id, { quantity: Math.min(10, app.quantity + 1) })}
                            data-testid={`btn-qty-inc-${app.id}`}
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
  
                      <div className="space-y-1.5">
                        <label className="text-xs text-muted-foreground font-medium">
                          일일 사용시간
                          {app.alwaysOn && <span className="ml-1 text-blue-500">(고정)</span>}
                        </label>
                        {app.alwaysOn ? (
                          <div className="flex items-center gap-1.5 h-8">
                            <span className="text-sm font-medium text-blue-600">24시간</span>
                            <Clock className="h-3.5 w-3.5 text-blue-400" />
                          </div>
                        ) : (
                          <Input
                            type="number"
                            className="w-24 h-8 text-sm"
                            value={app.dailyHours}
                            step="0.5"
                            min="0"
                            max="24"
                            onChange={e =>
                              onUpdate(app.id, {
                                dailyHours: Math.min(24, Math.max(0, Number(e.target.value) || 0)),
                              })
                            }
                            data-testid={`input-hours-${app.id}`}
                          />
                        )}
                      </div>
                    </div>
  
                    {app.wattageNote && (
                      <div className="flex items-start gap-1.5 mt-3 p-2.5 rounded-md bg-amber-50 border border-amber-100">
                        <Info className="h-3.5 w-3.5 text-amber-500 mt-0.5 shrink-0" />
                        <p className="text-[11px] text-amber-700 leading-relaxed">{app.wattageNote}</p>
                      </div>
                    )}
                  </div>
  
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground hover:text-destructive shrink-0"
                    onClick={() => onRemove(app.id)}
                    data-testid={`btn-remove-${app.id}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }
  