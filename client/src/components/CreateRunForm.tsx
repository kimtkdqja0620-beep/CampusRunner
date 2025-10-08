import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface CreateRunFormProps {
  onSubmit: (data: any) => void;
  isSubmitting?: boolean;
}

export default function CreateRunForm({ onSubmit, isSubmitting }: CreateRunFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    studentId: "",
    phone: "",
    date: "",
    time: "",
    location: "",
    maxParticipants: "",
    distance: "",
    duration: "",
    chatLink: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      maxParticipants: parseInt(formData.maxParticipants),
    });
    setFormData({
      name: "",
      email: "",
      department: "",
      studentId: "",
      phone: "",
      date: "",
      time: "",
      location: "",
      maxParticipants: "",
      distance: "",
      duration: "",
      chatLink: ""
    });
  };

  return (
    <section id="create-run" className="py-16 md:py-20">
      <div className="max-w-3xl mx-auto px-4">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-3xl md:text-4xl mb-2">러닝 개설 신청</CardTitle>
            <CardDescription className="text-base">
              새로운 러닝 모임을 개설하고 함께 달릴 메이트를 모집하세요
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">이름 *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="홍길동"
                    required
                    disabled={isSubmitting}
                    data-testid="input-create-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">이메일 *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@university.ac.kr"
                    required
                    disabled={isSubmitting}
                    data-testid="input-create-email"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="department">학과 *</Label>
                  <Input
                    id="department"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    placeholder="컴퓨터공학과"
                    required
                    disabled={isSubmitting}
                    data-testid="input-create-department"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="studentId">학번 *</Label>
                  <Input
                    id="studentId"
                    name="studentId"
                    value={formData.studentId}
                    onChange={handleChange}
                    placeholder="2021123456"
                    required
                    disabled={isSubmitting}
                    data-testid="input-create-studentid"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">전화번호 *</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="010-1234-5678"
                  required
                  disabled={isSubmitting}
                  data-testid="input-create-phone"
                />
              </div>

              <div className="border-t pt-6">
                <h3 className="font-semibold text-lg mb-4">러닝 정보</h3>
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="date">러닝 날짜 *</Label>
                      <Input
                        id="date"
                        name="date"
                        type="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        disabled={isSubmitting}
                        data-testid="input-create-date"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="time">시작 시간 *</Label>
                      <Input
                        id="time"
                        name="time"
                        type="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        disabled={isSubmitting}
                        data-testid="input-create-time"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">출발 장소 *</Label>
                    <Input
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="서울대학교 정문"
                      required
                      disabled={isSubmitting}
                      data-testid="input-create-location"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="maxParticipants">모집 인원 *</Label>
                    <Input
                      id="maxParticipants"
                      name="maxParticipants"
                      type="number"
                      min="2"
                      value={formData.maxParticipants}
                      onChange={handleChange}
                      placeholder="10"
                      required
                      disabled={isSubmitting}
                      data-testid="input-create-participants"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="distance">예상 거리 *</Label>
                      <Input
                        id="distance"
                        name="distance"
                        value={formData.distance}
                        onChange={handleChange}
                        placeholder="5km"
                        required
                        disabled={isSubmitting}
                        data-testid="input-create-distance"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="duration">예상 시간 *</Label>
                      <Input
                        id="duration"
                        name="duration"
                        value={formData.duration}
                        onChange={handleChange}
                        placeholder="30분"
                        required
                        disabled={isSubmitting}
                        data-testid="input-create-duration"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="chatLink">카카오톡 오픈채팅방 링크 *</Label>
                    <Input
                      id="chatLink"
                      name="chatLink"
                      type="url"
                      value={formData.chatLink}
                      onChange={handleChange}
                      placeholder="https://open.kakao.com/o/..."
                      required
                      disabled={isSubmitting}
                      data-testid="input-create-chatlink"
                    />
                  </div>
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 text-lg" 
                disabled={isSubmitting}
                data-testid="button-submit-create"
              >
                {isSubmitting ? "신청 중..." : "러닝 개설 신청하기"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
