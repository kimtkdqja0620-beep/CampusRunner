import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import Hero from "@/components/Hero";
import RunningList from "@/components/RunningList";
import WhyRunTogether from "@/components/WhyRunTogether";
import CreateRunForm from "@/components/CreateRunForm";
import AdvertiserSection from "@/components/AdvertiserSection";
import SuccessDialog from "@/components/SuccessDialog";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Shield } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Run } from "@shared/schema";

export default function Home() {
  const { toast } = useToast();
  const [successDialogOpen, setSuccessDialogOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState({
    title: "",
    description: "",
    chatLink: ""
  });

  const { data: runs = [], isLoading } = useQuery<Run[]>({
    queryKey: ['/api/runs'],
  });

  const createRunMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch('/api/runs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to create run');
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['/api/runs'] });
      setSuccessMessage({
        title: "러닝 개설 신청 완료!",
        description: "검토 후 승인되면 목록에 표시됩니다",
        chatLink: data.chatLink
      });
      setSuccessDialogOpen(true);
      toast({
        title: "러닝 개설 신청 완료",
        description: "검토 후 목록에 표시됩니다",
      });
    },
    onError: () => {
      toast({
        title: "오류",
        description: "러닝 개설 신청에 실패했습니다",
        variant: "destructive",
      });
    },
  });

  const createAdMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch('/api/advertisements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to create advertisement');
      return res.json();
    },
    onSuccess: () => {
      setSuccessMessage({
        title: "광고 신청 완료!",
        description: "담당자가 곧 연락드리겠습니다",
        chatLink: ""
      });
      setSuccessDialogOpen(true);
      toast({
        title: "광고 신청 완료",
        description: "담당자가 곧 연락드리겠습니다",
      });
    },
    onError: () => {
      toast({
        title: "오류",
        description: "광고 신청에 실패했습니다",
        variant: "destructive",
      });
    },
  });

  const handleCreateRunSubmit = (data: any) => {
    createRunMutation.mutate(data);
  };

  const handleAdvertiserSubmit = (data: any) => {
    createAdMutation.mutate(data);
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
        <RunningList events={runs} isLoading={isLoading} />
        <WhyRunTogether />
        <CreateRunForm onSubmit={handleCreateRunSubmit} isSubmitting={createRunMutation.isPending} />
        <AdvertiserSection onSubmit={handleAdvertiserSubmit} isSubmitting={createAdMutation.isPending} />
      </main>

      <footer className="bg-card/50 border-t py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6 mb-6 text-sm">
            <div>
              <h3 className="font-semibold mb-2">사업자 정보</h3>
              <p className="text-muted-foreground">사업자명: 캠퍼스러너</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">개인정보책임자</h3>
              <p className="text-muted-foreground">김상범</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">주소</h3>
              <p className="text-muted-foreground">성북구 정릉로 77 국민대학교 경영관</p>
            </div>
          </div>
          <div className="text-center text-sm text-muted-foreground border-t pt-6">
            <p>© 2025 캠퍼스러너. All rights reserved.</p>
          </div>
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
