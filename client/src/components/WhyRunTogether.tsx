import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Users, TrendingUp } from "lucide-react";

export default function WhyRunTogether() {
  const benefits = [
    {
      icon: Heart,
      title: "동기부여",
      description: "혼자서는 힘들 때, 함께라면 끝까지 달릴 수 있어요"
    },
    {
      icon: Users,
      title: "새로운 친구",
      description: "같은 목표를 가진 캠퍼스 친구들을 만나보세요"
    },
    {
      icon: TrendingUp,
      title: "건강한 루틴",
      description: "규칙적인 러닝으로 건강한 대학 생활을 만들어가요"
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-card/50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            왜 함께 달려야 할까요?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            혼자 뛰는 건 외롭죠? 함께 뛰며 서로의 페이스메이커가 되어주세요!<br />
            운동화 끈을 묶는 순간부터, 결승선을 통과하는 순간까지 우리는 함께 달립니다
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card key={index} className="text-center" data-testid={`card-benefit-${index}`}>
                <CardHeader>
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
