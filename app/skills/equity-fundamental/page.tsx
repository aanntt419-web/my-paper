import Link from "next/link";

export default function EquityFundamentalPage() {
  return (
    <main className="min-h-screen bg-background px-6 lg:px-16 py-16">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="space-y-3">
          <span className="text-xs tracking-widest uppercase text-muted-foreground">
            Skill Detail
          </span>
          <h1 className="text-3xl md:text-4xl font-medium text-foreground">
            기업 펀더멘탈 분석
          </h1>
          <p className="text-sm text-muted-foreground">
            재무제표와 사업 구조를 통해 기업의 내재 가치를 파악하는 방법에 대한 개요 페이지입니다.
          </p>
        </div>

        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <p>
            기업 펀더멘탈 분석은 재무제표(손익계산서, 재무상태표, 현금흐름표)를
            중심으로 기업의 수익성, 성장성, 안정성을 점검하는 과정입니다. 매출
            성장률, 영업이익률, 순이익률과 같은 지표를 통해 사업의 경쟁력을
            살펴봅니다.
          </p>
          <p>
            또한 부채비율, 유동비율, 이자보상배율 등을 통해 재무 안정성을
            확인하고, 잉여현금흐름(Free Cash Flow)을 통해 지속 가능한 이익
            창출 구조인지 점검합니다. ROE, ROA 같은 수익성 지표도 핵심입니다.
          </p>
          <p>
            마지막으로 밸류에이션(Valuation) 관점에서 PER, PBR, PSR, EV/EBITDA
            등의 지표를 사용하여 현재 주가가 고평가/저평가인지 상대적으로
            판단합니다.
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

