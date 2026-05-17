import { BillSettings, HousingType, WelfareType } from '@/lib/calculator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Settings2, Sun } from 'lucide-react';

const MONTHS = [
  '1월', '2월', '3월', '4월', '5월', '6월',
  '7월', '8월', '9월', '10월', '11월', '12월',
];

const WELFARE_OPTIONS: { value: WelfareType; label: string; desc: string }[] = [
  { value: 'none', label: '해당 없음', desc: '' },
  { value: 'disability', label: '장애인·국가유공자·기초생활수급자', desc: '30% 감면, 월 16,000원 한도' },
  { value: 'family5', label: '5인 이상 가구', desc: '30% 감면, 월 16,000원 한도' },
  { value: 'birth3', label: '3자녀 이상 출산가구', desc: '30% 감면, 월 16,000원 한도' },
];

interface Props {
  settings: BillSettings;
  onChange: (settings: BillSettings) => void;
}

export default function BillSettingsPanel({ settings, onChange }: Props) {
  const set = <K extends keyof BillSettings>(key: K, value: BillSettings[K]) =>
    onChange({ ...settings, [key]: value });

  const isSummer = settings.month === 7 || settings.month === 8;

  return (
    <Card>
      <CardHeader className="pb-3 border-b">
        <CardTitle className="text-base flex items-center gap-2">
          <Settings2 className="h-4 w-4 text-muted-foreground" />
          요금 설정
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 space-y-4">

        {/* 월 선택 */}
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium">계산 기준 월</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {isSummer
                ? '여름 요금 적용 (누진 구간 300/450kWh)'
                : '일반 요금 적용 (누진 구간 200/400kWh)'}
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {isSummer && <Sun className="h-3.5 w-3.5 text-amber-500" />}
            <Select
              value={String(settings.month)}
              onValueChange={v => set('month', Number(v))}
            >
              <SelectTrigger className="w-20 h-8 text-sm" data-testid="select-month">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {MONTHS.map((name, i) => (
                  <SelectItem key={i + 1} value={String(i + 1)}>{name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* 주택 유형 */}
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium">주택 유형</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {settings.housingType === 'low'
                ? '단독주택·빌라 등 (저압 공급)'
                : '아파트 단지 등 (고압 공급)'}
            </p>
          </div>
          <Select
            value={settings.housingType}
            onValueChange={v => set('housingType', v as HousingType)}
          >
            <SelectTrigger className="w-20 h-8 text-sm" data-testid="select-housing">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">저압</SelectItem>
              <SelectItem value="high">고압</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* 복지 할인 */}
        <div className="space-y-1.5">
          <p className="text-sm font-medium">복지 할인</p>
          <Select
            value={settings.welfareType}
            onValueChange={v => set('welfareType', v as WelfareType)}
          >
            <SelectTrigger className="w-full h-8 text-sm" data-testid="select-welfare">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {WELFARE_OPTIONS.map(opt => (
                <SelectItem key={opt.value} value={opt.value}>
                  <span>{opt.label}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {settings.welfareType !== 'none' && (
            <p className="text-[11px] text-amber-600">
              {WELFARE_OPTIONS.find(o => o.value === settings.welfareType)?.desc}
            </p>
          )}
        </div>

        {/* 대기전력 */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <div>
            <Label htmlFor="standby-toggle" className="text-sm font-medium cursor-pointer">
              대기전력 포함
            </Label>
            <p className="text-xs text-muted-foreground mt-0.5">
              전원 OFF 상태에서도 소비되는 전력 반영
            </p>
          </div>
          <Switch
            id="standby-toggle"
            checked={settings.includeStandby}
            onCheckedChange={v => set('includeStandby', v)}
            data-testid="switch-standby"
          />
        </div>

      </CardContent>
    </Card>
  );
}
