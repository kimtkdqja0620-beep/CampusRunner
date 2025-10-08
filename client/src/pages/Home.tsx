import { useState } from "react";
import Hero from "@/components/Hero";
import RunningList from "@/components/RunningList";
import WhyRunTogether from "@/components/WhyRunTogether";
import CreateRunForm from "@/components/CreateRunForm";
import AdvertiserSection from "@/components/AdvertiserSection";
import SuccessDialog from "@/components/SuccessDialog";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Shield } from "lucide-react";

export default function Home() {
  const [successDialogOpen, setSuccessDialogOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState({
    title: "",
    description: "",
    chatLink: ""
  });

  const mockEvents = [
    {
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
    },
    {
      id: 2,
      organizerName: "이영희",
      date: "2025년 10월 16일 (목)",
      time: "오후 6:00",
      location: "연세대학교 운동장",
      maxParticipants: 8,
      currentParticipants: 3,
      distance: "3km",
      duration: "20분",
      status: "모집중"
    },
    {
      id: 3,
      organizerName: "박민수",
      date: "2025년 10월 17일 (금)",
      time: "오전 6:30",
      location: "고려대학교 중앙광장",
      maxParticipants: 12,
      currentParticipants: 9,
      distance: "7km",
      duration: "45분",
      status: "모집중"
    }
  ];

  const handleCreateRunSubmit = (data: any) => {
    console.log('Create run:', data);
    setSuccessMessage({
      title: "러닝 개설 신청 완료!",
      description: "검토 후 승인되면 목록에 표시됩니다",
      chatLink: data.chatLink
    });
    setSuccessDialogOpen(true);
  };

  const handleAdvertiserSubmit = (data: any) => {
    console.log('Advertiser:', data);
    setSuccessMessage({
      title: "광고 신청 완료!",
      description: "담당자가 곧 연락드리겠습니다",
      chatLink: ""
    });
    setSuccessDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold text-primary">캠퍼스러너</h1>
          <Link href="/admin">
            <Button variant="ghost" size="sm" data-testid="link-admin">
              <Shield className="w-4 h-4 mr-2" />
              관리자
            </Button>
          </Link>
        </div>
      </header>

      <main className="pt-16">
        <Hero />
        <RunningList events={mockEvents} />
        <WhyRunTogether />
        <CreateRunForm onSubmit={handleCreateRunSubmit} />
        <AdvertiserSection onSubmit={handleAdvertiserSubmit} />
      </main>

      <footer className="bg-card/50 border-t py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 캠퍼스러너. All rights reserved.</p>
        </div>
      </footer>

      <SuccessDialog
        open={successDialogOpen}
        onOpenChange={setSuccessDialogOpen}
        title={successMessage.title}
        description={successMessage.description}
        chatLink={successMessage.chatLink || "https://campusrunner.com"}
      />
    </div>
  );
}
