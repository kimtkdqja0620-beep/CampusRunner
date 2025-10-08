import { useState } from "react";
import RunningCard, { type RunningEvent } from "./RunningCard";
import JoinRunDialog from "./JoinRunDialog";
import SuccessDialog from "./SuccessDialog";

interface RunningListProps {
  events: RunningEvent[];
}

export default function RunningList({ events }: RunningListProps) {
  const [selectedEvent, setSelectedEvent] = useState<RunningEvent | null>(null);
  const [joinDialogOpen, setJoinDialogOpen] = useState(false);
  const [successDialogOpen, setSuccessDialogOpen] = useState(false);
  const [chatLink, setChatLink] = useState("");

  const handleJoinClick = (event: RunningEvent) => {
    setSelectedEvent(event);
    setJoinDialogOpen(true);
  };

  const handleJoinSubmit = (data: any) => {
    console.log('Join data submitted:', data);
    setJoinDialogOpen(false);
    setChatLink("https://open.kakao.com/o/example123");
    setSuccessDialogOpen(true);
  };

  return (
    <section id="running-list" className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            모집중인 러닝
          </h2>
          <p className="text-lg text-muted-foreground">
            지금 참여 가능한 러닝 모임을 확인하세요
          </p>
        </div>

        {events.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">
              현재 모집중인 러닝이 없습니다
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {events.map((event) => (
              <RunningCard
                key={event.id}
                event={event}
                onJoin={handleJoinClick}
              />
            ))}
          </div>
        )}
      </div>

      <JoinRunDialog
        event={selectedEvent}
        open={joinDialogOpen}
        onOpenChange={setJoinDialogOpen}
        onSubmit={handleJoinSubmit}
      />

      <SuccessDialog
        open={successDialogOpen}
        onOpenChange={setSuccessDialogOpen}
        chatLink={chatLink}
      />
    </section>
  );
}
