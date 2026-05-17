import { useState, useMemo, useEffect, useCallback } from 'react';
import { SelectedAppliance, calculateBill, DEFAULT_SETTINGS, BillSettings } from '@/lib/calculator';
import ApplianceSelector from '@/components/ApplianceSelector';
import SelectedList from '@/components/SelectedList';
import Summary from '@/components/Summary';
import Breakdown from '@/components/Breakdown';
import BillSettingsPanel from '@/components/BillSettings';
import { Button } from '@/components/ui/button';
import { Link2, Check } from 'lucide-react';

function encodeState(appliances: SelectedAppliance[]): string {
  try { return btoa(encodeURIComponent(JSON.stringify(appliances))); } catch { return ''; }
}
function decodeState(raw: string): SelectedAppliance[] | null {
  try { return JSON.parse(decodeURIComponent(atob(raw))); } catch { return null; }
}

export default function Home() {
  const [selectedAppliances, setSelectedAppliances] = useState<SelectedAppliance[]>(() => {
    const hash = window.location.hash.slice(1);
    if (hash) { const decoded = decodeState(hash); if (decoded) return decoded; }
    return [];
  });

  const [settings, setSettings] = useState<BillSettings>(DEFAULT_SETTINGS);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedAppliances.length === 0) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    } else {
      const encoded = encodeState(selectedAppliances);
      history.replaceState(null, '', `${window.location.pathname}${window.location.search}#${encoded}`);
    }
  }, [selectedAppliances]);

  const handleCopyLink = useCallback(() => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, []);

  const handleAddAppliance = (app: Omit<SelectedAppliance, 'id'>) => {
    setSelectedAppliances(prev => [...prev, { ...app, id: Math.random().toString(36).substr(2, 9) }]);
  };
  const handleUpdateAppliance = (id: string, updates: Partial<SelectedAppliance>) => {
    setSelectedAppliances(prev => prev.map(app => app.id === id ? { ...app, ...updates } : app));
  };
  const handleRemoveAppliance = (id: string) => {
    setSelectedAppliances(prev => prev.filter(app => app.id !== id));
  };

  const billResult = useMemo(() => calculateBill(selectedAppliances, settings), [selectedAppliances, settings]);

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">
        <header className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">전기요금 계산기</h1>
            <p className="text-muted-foreground">우리 집 가전제품 사용량으로 예상 전기요금을 확인해보세요.</p>
          </div>
          {selectedAppliances.length > 0 && (
            <Button variant="outline" size="sm" onClick={handleCopyLink} className="shrink-0 mt-1" data-testid="button-copy-link">
              {copied ? (<><Check className="h-4 w-4 mr-2 text-green-600" /><span className="text-green-600">복사됨</span></>)
                : (<><Link2 className="h-4 w-4 mr-2" />링크 공유</>)}
            </Button>
          )}
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-6">
            <ApplianceSelector onAdd={handleAddAppliance} selectedAppliances={selectedAppliances} currentBillResult={billResult} settings={settings} />
            <SelectedList appliances={selectedAppliances} onUpdate={handleUpdateAppliance} onRemove={handleRemoveAppliance} />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <BillSettingsPanel settings={settings} onChange={setSettings} />
            <Summary billResult={billResult} appliances={selectedAppliances} settings={settings} />
            <Breakdown billResult={billResult} />
          </div>
        </div>
      </div>
    </div>
  );
}
