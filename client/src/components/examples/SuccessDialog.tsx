import { useState } from "react";
import SuccessDialog from '../SuccessDialog';
import { Button } from "@/components/ui/button";

export default function SuccessDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>성공 다이얼로그 열기</Button>
      <SuccessDialog
        open={open}
        onOpenChange={setOpen}
        chatLink="https://open.kakao.com/o/example123"
      />
    </div>
  );
}
