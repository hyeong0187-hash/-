import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  APPLIANCE_DATA, CATEGORIES, SelectedAppliance,
  BillResult, BillSettings, calculateBill,
} from '@/lib/calculator';
import { Search, Plus, TrendingUp, Zap, Clock } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Props {
  onAdd: (app: Omit<SelectedAppliance, 'id'>) => void;
  selectedAppliances: SelectedAppliance[];
  currentBillResult: BillResult;
  settings: BillSettings;
}

export default function ApplianceSelector({ onAdd, selectedAppliances, currentBillResult, settings }: Props) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [hoveredDefId, setHoveredDefId] = useState<string | null>(null);

  const filteredAppliances = useMemo(() => {
    return APPLIANCE_DATA.filter(app => {
      const matchSearch = app.name.toLowerCase().includes(search.toLowerCase());
      const matchCat = selectedCategory ? app.category === selectedCategory : true;
      return matchSearch && matchCat;
    });
  }, [search, selectedCategory]);

  const preview = useMemo(() => {
    if (!hoveredDefId) return null;
    const def = APPLIANCE_DATA.find(a => a.id === hoveredDefId);
    if (!def) return null;

    const previewAppliance: SelectedAppliance = {
      id: '__preview__',
      defId: def.id,
      name: def.name,
      category: def.category,
      wattage: def.defaultWattage,
      quantity: 1,
      dailyHours: def.alwaysOn ? 24 : 1,
      alwaysOn: def.alwaysOn,
      wattageNote: def.wattageNote,
      standbyWattage: def.standbyWattage,
    };

    const previewBill = calculateBill([...selectedAppliances, previewAppliance], settings);
    const deltaKwh = previewBill.totalKwh - currentBillResult.totalKwh;
    const deltaBill = previewBill.totalBill - currentBillResult.totalBill;

    return { deltaKwh, deltaBill, isAlwaysOn: !!def.alwaysOn };
  }, [hoveredDefId, selectedAppliances, currentBillResult, settings]);

  const formatCurrency = (n: number) => new Intl.NumberFormat('ko-KR').format(Math.round(n));

  return (
    <Card>
      <CardHeader className="pb-3 border-b">
        <CardTitle className="text-lg">가전제품 추가</CardTitle>
        <div className="relative mt-2">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="제품명 검색..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9"
            data-testid="input-search-appliance"
          />
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          <Badge
            variant={selectedCategory === null ? 'default' : 'secondary'}
            className="cursor-pointer"
            onClick={() => setSelectedCategory(null)}
            data-testid="badge-category-all"
          >
            전체
          </Badge>
          {CATEGORIES.map(cat => (
            <Badge
              key={cat}
              variant={selectedCategory === cat ? 'default' : 'secondary'}
              className="cursor-pointer"
              onClick={() => setSelectedCategory(cat)}
              data-testid={`badge-category-${cat}`}
            >
              {cat}
            </Badge>
          ))}
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[300px]">
          <div className="divide-y">
            {filteredAppliances.map(app => {
              const isHovered = hoveredDefId === app.id;
              return (
                <div
                  key={app.id}
                  className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors cursor-default"
                  onMouseEnter={() => setHoveredDefId(app.id)}
                  onMouseLeave={() => setHoveredDefId(null)}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-sm">{app.name}</p>
                      {app.alwaysOn && (
                        <span className="inline-flex items-center gap-0.5 text-[10px] px-1.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 font-medium">
                          <Clock className="h-2.5 w-2.5" />
                          상시가동
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {app.category} · {app.defaultWattage}W
                      {app.alwaysOn && <span className="ml-1">· 24시간</span>}
                      {app.standbyWattage && !app.alwaysOn && (
                        <span className="ml-1 text-slate-400">· 대기 {app.standbyWattage}W</span>
                      )}
                    </p>

                    {isHovered && preview && (
                      <div className="flex items-center gap-3 mt-2 animate-in fade-in slide-in-from-left-1 duration-150">
                        <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 font-medium">
                          <TrendingUp className="h-3 w-3" />
                          +{formatCurrency(preview.deltaBill)}원/월
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-slate-50 border border-slate-200 text-slate-600">
                          <Zap className="h-3 w-3" />
                          +{preview.deltaKwh.toFixed(1)} kWh
                        </span>
                        <span className="text-[10px] text-muted-foreground">
                          {preview.isAlwaysOn ? '1개 · 24시간/일' : '1개 · 1시간/일'}
                        </span>
                      </div>
                    )}
                  </div>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onAdd({
                      defId: app.id,
                      name: app.name,
                      category: app.category,
                      wattage: app.defaultWattage,
                      quantity: 1,
                      dailyHours: app.alwaysOn ? 24 : 1,
                      alwaysOn: app.alwaysOn,
                      wattageNote: app.wattageNote,
                      standbyWattage: app.standbyWattage,
                    })}
                    className="ml-3 shrink-0"
                    data-testid={`button-add-${app.id}`}
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    추가
                  </Button>
                </div>
              );
            })}
            {filteredAppliances.length === 0 && (
              <div className="p-8 text-center text-muted-foreground">검색 결과가 없습니다.</div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
