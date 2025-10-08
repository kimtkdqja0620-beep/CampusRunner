import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar, Clock, MapPin, Users, Zap, MessageCircle } from "lucide-react";
import type { RunningEvent } from "./RunningCard";

interface JoinRunDialogProps {
  event: RunningEvent | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: { name: string; phone: string; email: string }) => void;
}

export default function JoinRunDialog({ event, open, onOpenChange, onSubmit }: JoinRunDialogProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ name, phone, email });
    setName("");
    setPhone("");
    setEmail("");
  };

  if (!event) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="dialog-join-run">
        <DialogHeader>
          <DialogTitle className="text-2xl">러닝 참여 신청</DialogTitle>
          <DialogDescription>
            아래 정보를 입력하시면 오픈채팅방 링크를 안내해드립니다
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="bg-card p-6 rounded-lg space-y-3 border">
            <h3 className="font-semibold text-lg mb-4">{event.organizerName}님의 러닝</h3>
            <div className="grid gap-3 text-sm">
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span>{event.time}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span>{event.location}</span>
              </div>
              <div className="flex items-center gap-3">
                <Users className="w-4 h-4 text-muted-foreground" />
                <span>{event.currentParticipants}/{event.maxParticipants}명 참여중</span>
              </div>
              <div className="flex items-center gap-3">
                <Zap className="w-4 h-4 text-muted-foreground" />
                <span>{event.distance} · {event.duration}</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="join-name">이름 *</Label>
              <Input
                id="join-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="홍길동"
                required
                data-testid="input-join-name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="join-phone">전화번호 *</Label>
              <Input
                id="join-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="010-1234-5678"
                required
                data-testid="input-join-phone"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="join-email">이메일 *</Label>
              <Input
                id="join-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@university.ac.kr"
                required
                data-testid="input-join-email"
              />
            </div>

            <DialogFooter className="gap-2">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)} data-testid="button-cancel-join">
                취소
              </Button>
              <Button type="submit" data-testid="button-submit-join">
                참여 신청
              </Button>
            </DialogFooter>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
