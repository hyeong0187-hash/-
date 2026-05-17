import { BillResult } from '@/lib/calculator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

interface Props {
  billResult: BillResult;
}

export default function Breakdown({ billResult }: Props) {
  const fmt = (n: number) => new Intl.NumberFormat('ko-KR').format(Math.floor(n));
  const [t1, t2] = billResult.tierThresholds;

  return (
    <Card>
      <CardHeader className="pb-3 border-b">
        <CardTitle className="text-lg">요금 상세 내역</CardTitle>
      </CardHeader>
      <CardContent className="p-4 space-y-3 text-sm">

        {/* 기본요금 */}
        <div className="flex justify-between font-medium">
          <span>기본요금</span>
          <span>{fmt(billResult.basicCharge)}원</span>
        </div>

        <Separator />

        {/* 전력량요금 */}
        <div className="space-y-1.5">
          <div className="flex justify-between font-medium">
            <span>전력량요금</span>
            <span>{fmt(billResult.energyCharge)}원</span>
          </div>
          {billResult.energyChargeTier1 > 0 && (
            <div className="flex justify-between text-muted-foreground pl-3 text-xs">
              <span>1구간 (처음 {t1}kWh)</span>
              <span>{fmt(billResult.energyChargeTier1)}원</span>
            </div>
          )}
          {billResult.energyChargeTier2 > 0 && (
            <div className="flex justify-between text-muted-foreground pl-3 text-xs">
              <span>2구간 ({t1+1}~{t2}kWh)</span>
              <span>{fmt(billResult.energyChargeTier2)}원</span>
            </div>
          )}
          {billResult.energyChargeTier3 > 0 && (
            <div className="flex justify-between text-muted-foreground pl-3 text-xs">
              <span>3구간 ({t2+1}kWh 초과)</span>
              <span>{fmt(billResult.energyChargeTier3)}원</span>
            </div>
          )}
        </div>

        <Separator />

        {/* 부가 요금 */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-muted-foreground">
            <span>기후환경요금 ({billResult.totalKwh.toFixed(1)}kWh × 9.0원)</span>
            <span>{fmt(billResult.climateFee)}원</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>연료비조정액 ({billResult.totalKwh.toFixed(1)}kWh × 5.0원)</span>
            <span>{fmt(billResult.fuelAdjustment)}원</span>
          </div>
        </div>

        {/* 전기요금계 */}
        <div className="flex justify-between font-medium pt-1 border-t">
          <span>전기요금계 (A)</span>
          <span>{fmt(billResult.subtotal)}원</span>
        </div>

        {/* 공제/할인 */}
        {(billResult.essentialDeduction > 0 || billResult.welfareDiscount > 0) && (
          <div className="space-y-1.5 bg-green-50 border border-green-100 rounded-md p-2.5">
            {billResult.essentialDeduction > 0 && (
              <div className="flex justify-between text-green-700 text-xs">
                <span>필수사용량 보장공제 (200kWh 이하)</span>
                <span>-{fmt(billResult.essentialDeduction)}원</span>
              </div>
            )}
            {billResult.welfareDiscount > 0 && (
              <div className="flex justify-between text-green-700 text-xs">
                <span>복지 할인 (A × 30%, 최대 16,000원)</span>
                <span>-{fmt(billResult.welfareDiscount)}원</span>
              </div>
            )}
            <div className="flex justify-between text-green-800 font-medium text-xs border-t border-green-200 pt-1.5 mt-1">
              <span>조정 후 전기요금계 (B)</span>
              <span>{fmt(billResult.adjustedSubtotal)}원</span>
            </div>
          </div>
        )}

        {/* 세금 */}
        <div className="space-y-1.5 pt-1">
          <div className="flex justify-between text-muted-foreground">
            <span>부가가치세 (B × 10%)</span>
            <span>{fmt(billResult.vat)}원</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>전력산업기반기금 (B × 3.7%)</span>
            <span>{fmt(billResult.fund)}원</span>
          </div>
        </div>

        {/* 최종 */}
        <div className="bg-muted p-3 rounded-lg flex justify-between items-center font-bold">
          <span>청구금액 (원단위 절사)</span>
          <span className="text-lg text-primary" data-testid="text-breakdown-total">
            {new Intl.NumberFormat('ko-KR').format(billResult.totalBill)}원
          </span>
        </div>

        <p className="text-[10px] text-muted-foreground text-center pt-1">
          한전 2024년 기준 · 실제 고지서와 소폭 차이가 있을 수 있습니다
        </p>
      </CardContent>
    </Card>
  );
}
