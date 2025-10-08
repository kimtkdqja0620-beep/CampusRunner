import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MessageCircle, CheckCircle } from "lucide-react";

interface SuccessDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  chatLink: string;
  title?: string;
  description?: string;
}

export default function SuccessDialog({ 
  open, 
  onOpenChange, 
  chatLink,
  title = "참여 신청 완료!",
  description = "아래 오픈채팅방 링크로 입장해주세요"
}: SuccessDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md" data-testid="dialog-success">
        <DialogHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-chart-2/10 rounded-full flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-chart-2" />
          </div>
          <DialogTitle className="text-2xl">{title}</DialogTitle>
          <DialogDescription className="text-base">
            {description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="bg-card p-4 rounded-lg border">
            <div className="flex items-center gap-3 mb-3">
              <MessageCircle className="w-5 h-5 text-primary" />
              <span className="font-semibold">카카오톡 오픈채팅방</span>
            </div>
            <a 
              href={chatLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary hover:underline break-all"
              data-testid="link-openchat"
            >
              {chatLink}
            </a>
          </div>

          <Button 
            className="w-full h-12"
            onClick={() => window.open(chatLink, '_blank')}
            data-testid="button-open-chat"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            채팅방 입장하기
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
