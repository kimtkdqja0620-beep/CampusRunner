import { useState } from "react";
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

export default function AdminDashboard() {
  const [runApplications, setRunApplications] = useState([
    {
      id: 1,
      name: "김철수",
      email: "kim@example.com",
      department: "컴퓨터공학과",
      studentId: "2021123456",
      phone: "010-1234-5678",
      date: "2025-10-15",
      time: "07:00",
      location: "서울대학교 정문",
      maxParticipants: 10,
      distance: "5km",
      duration: "30분",
      chatLink: "https://open.kakao.com/o/example1",
      status: "모집중"
    },
    {
      id: 2,
      name: "이영희",
      email: "lee@example.com",
      department: "경영학과",
      studentId: "2022234567",
      phone: "010-2345-6789",
      date: "2025-10-16",
      time: "18:00",
      location: "연세대학교 운동장",
      maxParticipants: 8,
      distance: "3km",
      duration: "20분",
      chatLink: "https://open.kakao.com/o/example2",
      status: "모집중"
    }
  ]);

  const [adApplications] = useState([
    {
      id: 1,
      companyName: "(주)헬스케어",
      representative: "박민수",
      phone: "02-1234-5678",
      email: "contact@healthcare.com"
    },
    {
      id: 2,
      companyName: "스포츠웨어",
      representative: "최지영",
      phone: "02-2345-6789",
      email: "sales@sportswear.com"
    }
  ]);

  const handleHideRun = (id: number) => {
    console.log('Hiding run:', id);
    setRunApplications(prev =>
      prev.map(run =>
        run.id === id ? { ...run, status: "취소됨" } : run
      )
    );
  };

  const activeRuns = runApplications.filter(run => run.status === "모집중");
  const hiddenRuns = runApplications.filter(run => run.status === "취소됨");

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
                {activeRuns.length === 0 ? (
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
                              <span>최대 {run.maxParticipants}명</span>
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
                {adApplications.length === 0 ? (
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
                      {adApplications.map((ad) => (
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
