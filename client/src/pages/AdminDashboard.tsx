import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Calendar, Clock, MapPin, Users, Zap, EyeOff, Briefcase } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import type { Run, Advertisement } from "@shared/schema";

export default function AdminDashboard() {
  const { toast } = useToast();

  const { data: runs = [], isLoading: runsLoading } = useQuery<Run[]>({
    queryKey: ['/api/admin/runs'],
  });

  const { data: ads = [], isLoading: adsLoading } = useQuery<Advertisement[]>({
    queryKey: ['/api/admin/advertisements'],
  });

  const hideRunMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await fetch(`/api/admin/runs/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: '취소됨' }),
      });
      if (!res.ok) throw new Error('Failed to hide run');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/runs'] });
      queryClient.invalidateQueries({ queryKey: ['/api/runs'] });
      toast({
        title: "숨김 처리 완료",
        description: "러닝이 사용자에게 더 이상 표시되지 않습니다",
      });
    },
    onError: () => {
      toast({
        title: "오류",
        description: "숨김 처리에 실패했습니다",
        variant: "destructive",
      });
    },
  });

  const handleHideRun = (id: number) => {
    if (confirm('이 러닝을 숨김 처리하시겠습니까?')) {
      hideRunMutation.mutate(id);
    }
  };

  const activeRuns = runs.filter(run => run.status === "모집중");
  const hiddenRuns = runs.filter(run => run.status === "취소됨");

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold">관리자 대시보드</h1>
          <Link href="/">
            <Button variant="ghost" size="sm" data-testid="link-back-home">
              <ArrowLeft className="w-4 h-4 mr-2" />
              홈으로
            </Button>
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <Tabs defaultValue="runs" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="runs" data-testid="tab-runs">
              러닝 개설 신청
            </TabsTrigger>
            <TabsTrigger value="ads" data-testid="tab-ads">
              광고 신청
            </TabsTrigger>
          </TabsList>

          <TabsContent value="runs" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  러닝 개설 신청 목록
                </CardTitle>
              </CardHeader>
              <CardContent>
                {runsLoading ? (
                  <p className="text-center py-8 text-muted-foreground">로딩 중...</p>
                ) : activeRuns.length === 0 ? (
                  <p className="text-center py-8 text-muted-foreground">
                    신청된 러닝이 없습니다
                  </p>
                ) : (
                  <div className="space-y-4">
                    {activeRuns.map((run) => (
                      <Card key={run.id} data-testid={`card-admin-run-${run.id}`}>
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="font-semibold text-lg">
                                  {run.name}님의 러닝
                                </h3>
                                <Badge className="bg-chart-2 text-white">
                                  {run.status}
                                </Badge>
                              </div>
                              <div className="grid md:grid-cols-2 gap-2 text-sm text-muted-foreground">
                                <div>학과: {run.department}</div>
                                <div>학번: {run.studentId}</div>
                                <div>연락처: {run.phone}</div>
                                <div>이메일: {run.email}</div>
                              </div>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="grid md:grid-cols-2 gap-3 text-sm">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-muted-foreground" />
                              <span>{run.date}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-muted-foreground" />
                              <span>{run.time}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4 text-muted-foreground" />
                              <span>{run.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="w-4 h-4 text-muted-foreground" />
                              <span>{run.currentParticipants}/{run.maxParticipants}명</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Zap className="w-4 h-4 text-muted-foreground" />
                              <span>{run.distance} · {run.duration}</span>
                            </div>
                          </div>
                          <div className="pt-3 border-t flex items-center justify-between gap-4">
                            <div className="text-sm">
                              <span className="text-muted-foreground">오픈채팅: </span>
                              <a
                                href={run.chatLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary hover:underline break-all"
                              >
                                {run.chatLink}
                              </a>
                            </div>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleHideRun(run.id)}
                              disabled={hideRunMutation.isPending}
                              data-testid={`button-hide-${run.id}`}
                            >
                              <EyeOff className="w-4 h-4 mr-2" />
                              숨김 처리
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {hiddenRuns.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-muted-foreground">
                    숨김 처리된 러닝
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {hiddenRuns.map((run) => (
                      <div
                        key={run.id}
                        className="p-4 bg-muted/50 rounded-lg text-sm"
                        data-testid={`card-hidden-run-${run.id}`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{run.name}님의 러닝 - {run.date}</span>
                          <Badge variant="secondary">{run.status}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="ads">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5" />
                  광고 신청 목록
                </CardTitle>
              </CardHeader>
              <CardContent>
                {adsLoading ? (
                  <p className="text-center py-8 text-muted-foreground">로딩 중...</p>
                ) : ads.length === 0 ? (
                  <p className="text-center py-8 text-muted-foreground">
                    신청된 광고가 없습니다
                  </p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>기업명</TableHead>
                        <TableHead>대표자명</TableHead>
                        <TableHead>전화번호</TableHead>
                        <TableHead>이메일</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {ads.map((ad) => (
                        <TableRow key={ad.id} data-testid={`row-ad-${ad.id}`}>
                          <TableCell className="font-medium">
                            {ad.companyName}
                          </TableCell>
                          <TableCell>{ad.representative}</TableCell>
                          <TableCell>{ad.phone}</TableCell>
                          <TableCell>{ad.email}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
