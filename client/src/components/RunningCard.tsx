import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Users, Zap } from "lucide-react";

export interface RunningEvent {
  id: number;
  organizerName: string;
  date: string;
  time: string;
  location: string;
  maxParticipants: number;
  currentParticipants: number;
  distance: string;
  duration: string;
  status: string;
}

interface RunningCardProps {
  event: RunningEvent;
  onJoin: (event: RunningEvent) => void;
}

export default function RunningCard({ event, onJoin }: RunningCardProps) {
  const progressPercentage = (event.currentParticipants / event.maxParticipants) * 100;
  
  return (
    <Card className="hover-elevate transition-all duration-200" data-testid={`card-run-${event.id}`}>
      <CardHeader className="space-y-3 pb-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-xl font-semibold line-clamp-1">
            {event.organizerName}님의 러닝
          </h3>
          <Badge className="bg-chart-2 text-white shrink-0" data-testid={`badge-status-${event.id}`}>
            모집중
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm">
            <Calendar className="w-4 h-4 text-muted-foreground shrink-0" />
            <span className="text-foreground">{event.date}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Clock className="w-4 h-4 text-muted-foreground shrink-0" />
            <span className="text-foreground">{event.time}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <MapPin className="w-4 h-4 text-muted-foreground shrink-0" />
            <span className="text-foreground">{event.location}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Zap className="w-4 h-4 text-muted-foreground shrink-0" />
            <span className="text-foreground">{event.distance} · {event.duration}</span>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-muted-foreground" />
              <span className="font-medium">{event.currentParticipants}/{event.maxParticipants}명 참여중</span>
            </div>
            <span className="text-muted-foreground">{Math.round(progressPercentage)}%</span>
          </div>
          <div className="w-full bg-secondary rounded-full h-2">
            <div 
              className="bg-primary rounded-full h-2 transition-all" 
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </CardContent>
      
      <CardFooter>
        <Button 
          className="w-full h-12" 
          onClick={() => onJoin(event)}
          data-testid={`button-join-${event.id}`}
        >
          참여 신청하기
        </Button>
      </CardFooter>
    </Card>
  );
}
