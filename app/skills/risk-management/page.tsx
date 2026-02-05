import Link from "next/link";

export default function RiskManagementPage() {
  return (
    <main className="min-h-screen bg-background px-6 lg:px-16 py-16">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="space-y-3">
          <span className="text-xs tracking-widest uppercase text-muted-foreground">
            Skill Detail
          </span>
          <h1 className="text-3xl md:text-4xl font-medium text-foreground">
            리스크 관리
          </h1>
          <p className="text-sm text-muted-foreground">
            포지션 크기와 손절 기준을 정해 계좌를 보호하는 방법에 대한 개요 페이지입니다.
          </p>
        </div>

        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <p>
            리스크 관리는 &quot;얼마나 벌 것인가&quot;보다
            &quot;얼마나 잃을 수 있는가&quot;를 먼저 정하는 과정입니다. 한 번의
            거래에서 계좌의 1~2% 이상을 잃지 않도록 포지션 크기를 조절하는
            것이 기본 원칙입니다.
          </p>
          <p>
            진입 가격과 손절 가격 사이의 거리(리스크)를 먼저 정한 뒤, 계좌
            규모에 맞게 수량을 계산합니다. 또한 최대 보유 종목 수, 레버리지
            한도, 하루/주간 최대 손실 한도를 미리 정해두면 감정적인 매매를
            줄이는 데 도움이 됩니다.
          </p>
          <p>
            기록 또한 중요합니다. 거래 일지(Trading Journal)를 통해 손실
            패턴을 파악하고, 규칙 위반 사례를 정리하며 시스템을 계속해서
            개선해 나가는 것이 장기 생존의 핵심입니다.
          </p>
        </div>

        <div>
          <Link
            href="/#about"
            className="text-sm text-muted-foreground hover:text-primary underline underline-offset-4"
          >
            ← 전문 분야 섹션으로 돌아가기
          </Link>
        </div>
      </div>
    </main>
  );
}

