import { Button } from "@/components/ui/button";

export default function Hero() {
  const scrollToRuns = () => {
    const element = document.getElementById('running-list');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToCreate = () => {
    const element = document.getElementById('create-run');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/10 to-background" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          캠퍼스러너
        </h1>
        <p className="text-2xl md:text-3xl font-semibold mb-4 text-foreground">
          함께 달리면 더 멀리 갈 수 있습니다
        </p>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
          혼자가 아닌 함께, 캠퍼스에서 만나는 러닝 메이트<br />
          같은 시간, 같은 공간에서 시작하는 건강한 루틴
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="text-lg h-12"
            onClick={scrollToRuns}
            data-testid="button-view-runs"
          >
            러닝 모임 보기
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="text-lg h-12"
            onClick={scrollToCreate}
            data-testid="button-create-run"
          >
            러닝 개설하기
          </Button>
        </div>
      </div>
    </div>
  );
}
