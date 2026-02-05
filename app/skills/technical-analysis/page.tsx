import Link from "next/link";

export default function TechnicalAnalysisPage() {
  return (
    <main className="min-h-screen bg-background px-6 lg:px-16 py-16">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="space-y-3">
          <span className="text-xs tracking-widest uppercase text-muted-foreground">
            Skill Detail
          </span>
          <h1 className="text-3xl md:text-4xl font-medium text-foreground">
            기술적 분석
          </h1>
          <p className="text-sm text-muted-foreground">
            차트와 가격 데이터를 기반으로 매수·매도 타이밍을 찾는 방법에 대한 개요 페이지입니다.
          </p>
        </div>

        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <p>
            기술적 분석은 과거의 가격과 거래량 데이터를 바탕으로 미래의 가격
            움직임을 예측하려는 접근입니다. 추세(Trend), 지지/저항
            구간(Support &amp; Resistance), 패턴(Pattern), 지표(Indicator)를
            활용합니다.
          </p>
          <p>
            기본적으로는 추세선을 그려 상승/하락 추세를 파악하고, 이동평균선,
            RSI, MACD 등의 보조지표로 과열 구간과 전환 시그널을 확인합니다.
            캔들 패턴과 거래량을 함께 보면서 가짜 돌파(false breakout)를
            피하려는 노력도 필요합니다.
          </p>
          <p>
            실제 트레이딩에서는 하나의 신호만 믿기보다 여러 지표와
            타임프레임을 조합해 &quot;확률&quot;을 쌓는 방식으로 접근하는 것이
            중요합니다.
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

