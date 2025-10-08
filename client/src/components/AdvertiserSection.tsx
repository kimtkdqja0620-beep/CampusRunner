import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Briefcase } from "lucide-react";

interface AdvertiserSectionProps {
  onSubmit: (data: any) => void;
  isSubmitting?: boolean;
}

export default function AdvertiserSection({ onSubmit, isSubmitting }: AdvertiserSectionProps) {
  const [formData, setFormData] = useState({
    companyName: "",
    representative: "",
    phone: "",
    email: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      companyName: "",
      representative: "",
      phone: "",
      email: ""
    });
  };

  return (
    <section className="py-16 md:py-20 bg-card/30">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
            <Briefcase className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            광고주를 모집합니다
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            '캠퍼스러너'는 건강한 대학 문화를 응원하는 기업과 함께합니다<br />
            브랜드 노출 및 마케팅 기회를 제공합니다
          </p>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl">광고 신청</CardTitle>
            <CardDescription>
              아래 정보를 입력해주시면 담당자가 연락드리겠습니다
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="companyName">기업명 *</Label>
                <Input
                  id="companyName"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="(주)캠퍼스런"
                  required
                  disabled={isSubmitting}
                  data-testid="input-ad-company"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="representative">대표자명 *</Label>
                <Input
                  id="representative"
                  name="representative"
                  value={formData.representative}
                  onChange={handleChange}
                  placeholder="홍길동"
                  required
                  disabled={isSubmitting}
                  data-testid="input-ad-representative"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">전화번호 *</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="02-1234-5678"
                  required
                  disabled={isSubmitting}
                  data-testid="input-ad-phone"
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
                  placeholder="contact@company.com"
                  required
                  disabled={isSubmitting}
                  data-testid="input-ad-email"
                />
              </div>

              <Button 
                type="submit" 
                className="w-full h-12" 
                disabled={isSubmitting}
                data-testid="button-submit-ad"
              >
                {isSubmitting ? "신청 중..." : "광고 신청하기"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
