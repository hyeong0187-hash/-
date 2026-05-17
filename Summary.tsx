import { useMemo } from 'react';
import { BillResult, SelectedAppliance, BillSettings } from '@/lib/calculator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface Props {
  billResult: BillResult;
  appliances: SelectedAppliance[];
  settings: BillSettings;
}

export default function Summary({ billResult, appliances, settings }: Props) {
  const formatCurrency = (n: number) => new Intl.NumberFormat('ko-KR').format(Math.round(n));

  const chartData = useMemo(() => {
    const totals: Record<string, number> = {};
    appliances.forEach(app => {
      const kwh = (app.wattage * app.quantity * app.dailyHours * 30) / 1000;
      totals[app.category] = (totals[app.category] || 0) + kwh;
    });
    return Object.entries(totals)
      .map(([name, value]) => ({ name, value: Math.round(value * 10) / 10 }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
  }, [appliances]);

  const [t1, t2] = billResult.tierThresholds;
  const maxProgress = billResult.tier === 3 ? Math.max(billResult.totalKwh * 1.1, t2 + 100) : t2;
  const progressPercent = Math.min(100, (billResult.totalKwh / maxProgress) * 100);

  const tierColor =
    billResult.tier === 1 ? 'bg-green-500' :
    billResult.tier === 2 ? 'bg-yellow-500' : 'bg-red-500';

  return (
    <Card className="border-primary/20 shadow-md">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl flex items-center justify-between">
          <span>예상 월 전기요금</span>
          <div className="flex items-center gap-2">
            {billResult.isSummer && (
              <span className="text-xs font-normal px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full">여름 요금</span>
            )}
            <span className="text-sm font-normal text-muted-foreground px-2 py-1 bg-muted rounded-full">
              주택용 {settings.housingType === 'low' ? '저압' : '고압'}
            </span>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">

        <div className="flex items-end gap-2">
          <span className="text-4xl font-bold tracking-tight" data-testid="text-total-bill">
            {formatCurrency(billResult.totalBill)}
          </span>
          <span className="text-lg text-muted-foreground mb-1">원</span>
        </div>

        {/* kWh breakdown */}
        <div className="space-y-1.5 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">가전제품 사용량</span>
            <span className="font-medium">{billResult.applianceKwh.toFixed(1)} kWh</span>
          </div>
          {billResult.standbyKwh > 0 && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">대기전력 사용량</span>
              <span className="font-medium">{billResult.standbyKwh.toFixed(1)} kWh</span>
            </div>
          )}
          <div className="flex justify-between font-semibold border-t pt-1.5 mt-1">
            <span>총 예상 사용량</span>
            <span>{billResult.totalKwh.toFixed(1)} kWh</span>
          </div>
        </div>

        {/* Tier progress */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${tierColor}`} />
              <span className="font-medium">누진 {billResult.tier}구간</span>
            </div>
            {billResult.nextTierKwh !== null && (
              <span className="text-xs text-muted-foreground">
                다음 구간까지 {billResult.nextTierKwh.toFixed(1)} kWh 남음
              </span>
            )}
          </div>
          <Progress value={progressPercent} className="h-2" />
          <div className="flex justify-between text-[10px] text-muted-foreground">
            <span>0</span>
            <span>{t1}</span>
            <span>{t2}</span>
            {billResult.tier === 3 && <span>{Math.round(maxProgress)}</span>}
          </div>
        </div>

        {/* Discount badges */}
        {(billResult.essentialDeduction > 0 || billResult.welfareDiscount > 0) && (
          <div className="flex flex-wrap gap-2">
            {billResult.essentialDeduction > 0 && (
              <span className="text-xs px-2 py-1 bg-green-50 border border-green-200 text-green-700 rounded-full">
                필수사용량 공제 -{formatCurrency(billResult.essentialDeduction)}원
              </span>
            )}
            {billResult.welfareDiscount > 0 && (
              <span className="text-xs px-2 py-1 bg-blue-50 border border-blue-200 text-blue-700 rounded-full">
                복지 할인 -{formatCurrency(billResult.welfareDiscount)}원
              </span>
            )}
          </div>
        )}

        {/* Chart */}
        {chartData.length > 0 && (
          <div className="pt-4 border-t">
            <h4 className="text-sm font-medium mb-4">카테고리별 전력 사용량 (Top 5)</h4>
            <div className="h-[140px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={80} tick={{ fontSize: 12, fill: 'currentColor' }} />
                  <Tooltip
                    cursor={{ fill: 'transparent' }}
                    formatter={(value: number) => [`${value.toFixed(1)} kWh`, '사용량']}
                    contentStyle={{ borderRadius: '8px', border: '1px solid var(--border)', fontSize: '12px' }}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {chartData.map((_entry, index) => (
                      <Cell key={`cell-${index}`} fill="hsl(var(--primary))" opacity={1 - index * 0.15} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
