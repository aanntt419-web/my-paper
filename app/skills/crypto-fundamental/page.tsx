import Link from "next/link";

export default function CryptoFundamentalPage() {
  return (
    <main className="min-h-screen bg-background px-6 lg:px-16 py-16">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="space-y-3">
          <span className="text-xs tracking-widest uppercase text-muted-foreground">
            Skill Detail
          </span>
          <h1 className="text-3xl md:text-4xl font-medium text-foreground">
            코인 펀더멘탈 분석
          </h1>
          <p className="text-sm text-muted-foreground">
            온체인 데이터와 토크노믹스를 기반으로 코인의 가치를 살펴보는 방법에 대한 개요 페이지입니다.
          </p>
        </div>

        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <p>
            코인 펀더멘탈 분석은 프로젝트의 백서(Whitepaper)와 팀 구성, 토큰
            분배 구조(Tokenomics)를 먼저 확인하는 것에서 시작합니다. 토큰이
            어디에 얼마나 배분되어 있는지, 락업(Unlock) 일정은 어떻게 되는지가
            매우 중요합니다.
          </p>
          <p>
            온체인 데이터(Active Address, 거래 횟수, TVL, 스테이킹 비율 등)를
            통해 실제 사용성과 네트워크 활동성을 점검합니다. 단순 가격
            움직임이 아니라, 네트워크가 &quot;실제로 사용되고 있는지&quot;를
            확인하는 과정입니다.
          </p>
          <p>
            경쟁 프로젝트와 비교하여 사용처(Use case), 네트워크 효과, 커뮤니티
            활동 등을 함께 보면서 장기적으로 생존 가능한 프로젝트인지
            판단하려고 노력합니다.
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

