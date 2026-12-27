import { ArrowDown, ArrowUp, CircleDot, Compass, Grid2x2, Trophy } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SCORE_BY_ATTEMPT } from "@/lib/geo";

interface HowToPlayDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function HowToPlayDialog({ open, onOpenChange }: HowToPlayDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Arma Nasıl Oynanır?</DialogTitle>
          <DialogDescription>
            Her turda gizlenmiş kulüp armasını veya futbolcu portresini en fazla 5 hakta bulmaya çalış. Ne kadar erken bilirsen o kadar yüksek puan kazanırsın.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3.5 text-sm">
          {/* 2 Visual Modes */}
          <div className="rounded-2xl bg-surface-well p-4 space-y-2.5">
            <p className="font-semibold text-foreground">2 Görsel Gizleme Modu</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-xl bg-card p-3 shadow-xs space-y-1">
                <div className="flex items-center gap-1.5 font-semibold text-foreground">
                  <Grid2x2 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  Piksel
                </div>
                <p className="text-muted-foreground">
                  5×5 renk paletinden başlayarak her tahminde daha net karelerle çözülür.
                </p>
              </div>
              <div className="rounded-xl bg-card p-3 shadow-xs space-y-1">
                <div className="flex items-center gap-1.5 font-semibold text-foreground">
                  <CircleDot className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  Zoom-Out
                </div>
                <p className="text-muted-foreground">
                  Çemberin tam ortası görünür; her tahminde dışa doğru yeni halkalar açılır.
                </p>
              </div>
            </div>
          </div>

          {/* Scoring */}
          <div className="rounded-2xl bg-surface-well p-4 space-y-2.5">
            <div className="flex items-center gap-2">
              <Trophy className="h-4 w-4 text-primary" aria-hidden="true" />
              <p className="font-semibold text-foreground">Puanlama (5 hak)</p>
            </div>
            <div className="grid grid-cols-5 gap-2 text-center">
              {SCORE_BY_ATTEMPT.map((pts, idx) => (
                <div key={pts} className="rounded-xl bg-card py-2.5 px-1 shadow-xs">
                  <p className="text-[11px] text-muted-foreground">{idx + 1}. hak</p>
                  <p className="font-mono-num text-sm font-bold text-primary">{pts}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Deduction Clues */}
          <div className="rounded-2xl bg-surface-well p-4 space-y-2">
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-primary" aria-hidden="true" />
              <p className="font-semibold text-foreground">İpucu sütunları</p>
            </div>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              <li>
                <strong className="text-foreground">Arma Bilmece:</strong> Ülke, kuruluş yılı, stadyum kapasitesi, pusula yönü ve stadyumlar arası km mesafesi verilir.
              </li>
              <li>
                <strong className="text-foreground">Futbolcu Bilmece:</strong> Ülke, mevki, yaş, boy (cm) ve mevcut kulüp/lig ipuçları verilir.
              </li>
              <li>
                <strong className="text-foreground">Kariyer Zinciri:</strong> En büyük 100 kulüpten aktif yıldız ve efsanelerin kronolojik kulüp geçmişi listelenir; Tümü, Aktif, Efsaneler veya Süper Lig filtreleriyle oynayabilirsin.
              </li>
              <li>
                <strong className="text-foreground">Ortak Oyuncu (Hardcore · Tek Hak):</strong> Bir kulüp seçersin, Bot bu kulüple en az 1 ortak A Takım oyuncusu olan rastgele bir rakip kulüp verir. Tek hakta iki takımda da oynamış bir futbolcuyu bilerek seri rekoru ve nadirlik bonusu kazanırsın.
              </li>
              <li className="flex items-center gap-1.5 flex-wrap">
                <strong className="text-foreground">Oklar:</strong>
                <span className="inline-flex items-center gap-0.5 text-foreground font-medium">
                  <ArrowUp className="h-3 w-3" aria-hidden="true" /> daha yüksek,
                </span>
                <span className="inline-flex items-center gap-0.5 text-foreground font-medium">
                  <ArrowDown className="h-3 w-3" aria-hidden="true" /> daha düşük
                </span>
                değer anlamına gelir.
              </li>
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
