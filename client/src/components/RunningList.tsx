import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import RunningCard, { type RunningEvent } from "./RunningCard";
import JoinRunDialog from "./JoinRunDialog";
import SuccessDialog from "./SuccessDialog";
import { useToast } from "@/hooks/use-toast";
import type { Run } from "@shared/schema";

interface RunningListProps {
  events: Run[];
  isLoading?: boolean;
}

export default function RunningList({ events, isLoading }: RunningListProps) {
  const { toast } = useToast();
  const [selectedEvent, setSelectedEvent] = useState<Run | null>(null);
  const [joinDialogOpen, setJoinDialogOpen] = useState(false);
  const [successDialogOpen, setSuccessDialogOpen] = useState(false);
  const [chatLink, setChatLink] = useState("");

  const joinMutation = useMutation({
    mutationFn: async (data: { runId: number; name: string; phone: string; email: string }) => {
      const res = await fetch(`/api/runs/${data.runId}/participants`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          email: data.email,
        }),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || 'Failed to join run');
      }
      return res.json();
    },
    onSuccess: (data) => {
      setJoinDialogOpen(false);
      setChatLink(data.chatLink);
      setSuccessDialogOpen(true);
      toast({
        title: "참여 신청 완료!",
        description: "오픈채팅방으로 입장해주세요",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "오류",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleJoinClick = (event: Run) => {
    setSelectedEvent(event);
    setJoinDialogOpen(true);
  };

  const handleJoinSubmit = (data: any) => {
    if (!selectedEvent) return;
    joinMutation.mutate({
      runId: selectedEvent.id,
      ...data,
    });
  };

  const transformedEvents: RunningEvent[] = events.map(run => ({
    id: run.id,
    organizerName: run.name,
    date: new Date(run.date).toLocaleDateString('ko-KR', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric', 
      weekday: 'short' 
    }),
    time: run.time,
    location: run.location,
    maxParticipants: run.maxParticipants,
    currentParticipants: run.currentParticipants,
    distance: run.distance,
    duration: run.duration,
    status: run.status,
  }));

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

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">로딩 중...</p>
          </div>
        ) : transformedEvents.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">
              현재 모집중인 러닝이 없습니다
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {transformedEvents.map((event) => (
              <RunningCard
                key={event.id}
                event={event}
                onJoin={() => handleJoinClick(events.find(r => r.id === event.id)!)}
              />
            ))}
          </div>
        )}
      </div>

      {selectedEvent && (
        <JoinRunDialog
          event={selectedEvent ? {
            id: selectedEvent.id,
            organizerName: selectedEvent.name,
            date: new Date(selectedEvent.date).toLocaleDateString('ko-KR', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric', 
              weekday: 'short' 
            }),
            time: selectedEvent.time,
            location: selectedEvent.location,
            maxParticipants: selectedEvent.maxParticipants,
            currentParticipants: selectedEvent.currentParticipants,
            distance: selectedEvent.distance,
            duration: selectedEvent.duration,
            status: selectedEvent.status,
          } : null}
          open={joinDialogOpen}
          onOpenChange={setJoinDialogOpen}
          onSubmit={handleJoinSubmit}
        />
      )}

      <SuccessDialog
        open={successDialogOpen}
        onOpenChange={setSuccessDialogOpen}
        chatLink={chatLink}
      />
    </section>
  );
}
