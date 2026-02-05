"use client";

import Link from "next/link";

const skills = [
  { label: "기술적 분석", href: "/skills/technical-analysis" },
  { label: "기업 펀더멘탈 분석", href: "/skills/equity-fundamental" },
  { label: "코인 펀더멘탈 분석", href: "/skills/crypto-fundamental" },
  { label: "리스크 관리", href: "/skills/risk-management" },
];

const markets = [
  { name: "암호화폐 (Crypto)", active: true },
  { name: "코스피 (KOSPI)", active: true },
  { name: "나스닥 (NASDAQ)", active: true },
];

export function AboutSection() {
  return (
    <section className="px-6 lg:px-16 py-24 border-t border-border">
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
        <div>
          <span className="text-xs tracking-widest uppercase text-muted-foreground">
            About
          </span>
          <h2 className="text-3xl md:text-4xl font-medium text-foreground mt-4 mb-10">
            소개
          </h2>
          
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              안녕하세요. 저는 <span className="text-foreground font-medium">이동건</span>입니다.
              코인, 코스피, 나스닥 시장에서 트레이딩을 하고 있으며, 
              1년간의 경험을 쌓아가고 있는 성장하는 트레이더입니다.
            </p>
            <p>
              <span className="text-foreground font-medium">기술적 분석</span>을 통한 
              차트 패턴과 지표 분석, 그리고 <span className="text-foreground font-medium">기업 및 코인 
              펀더멘탈 분석</span>을 통해 종목의 내재 가치를 파악하는 것을 중요하게 생각합니다.
            </p>
            <p>
              <span className="text-foreground font-medium">리스크 관리</span>를 최우선으로 하며, 
              평균 2:1의 손익비를 유지하며 체계적인 트레이딩을 추구합니다. 
              아직 수익률은 개선 중이지만, 꾸준한 학습과 경험을 통해 성장해 나가고 있습니다.
            </p>
          </div>
        </div>

        <div className="space-y-12">
          <div className="p-6 bg-card border border-border shadow-sm">
            <h3 className="text-xs tracking-widest uppercase text-muted-foreground mb-6">
              전문 분야
            </h3>
            <div className="space-y-3">
              {skills.map((skill, index) => (
                <Link
                  key={skill.href}
                  href={skill.href}
                  className="flex items-center gap-4 group cursor-pointer"
                >
                  <span className="text-xs text-muted-foreground/50 w-6">
                    0{index + 1}
                  </span>
                  <span className="text-foreground group-hover:underline group-hover:text-primary transition-colors">
                    {skill.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="p-6 bg-card border border-border shadow-sm">
            <h3 className="text-xs tracking-widest uppercase text-muted-foreground mb-6">
              주요 시장
            </h3>
            <div className="space-y-4">
              {markets.map((market) => (
                <div 
                  key={market.name}
                  className="flex items-center justify-between pb-3 border-b border-border last:border-0 last:pb-0"
                >
                  <span className="text-foreground">{market.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {market.active ? 'Active' : 'Inactive'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
