import { useState } from "react";
import JoinRunDialog from '../JoinRunDialog';
import { Button } from "@/components/ui/button";

export default function JoinRunDialogExample() {
  const [open, setOpen] = useState(false);
  
  const mockEvent = {
    id: 1,
    organizerName: "김철수",
    date: "2025년 10월 15일 (수)",
    time: "오전 7:00",
    location: "서울대학교 정문",
    maxParticipants: 10,
    currentParticipants: 6,
    distance: "5km",
    duration: "30분",
    status: "모집중"
  };

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>참여 신청 다이얼로그 열기</Button>
      <JoinRunDialog 
        event={mockEvent}
        open={open}
        onOpenChange={setOpen}
        onSubmit={(data) => {
          console.log('Join submitted:', data);
          setOpen(false);
        }}
      />
    </div>
  );
}
