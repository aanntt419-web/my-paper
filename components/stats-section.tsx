"use client";

const stats = [
  {
    value: "-5%",
    label: "연간 수익률",
    note: "꾸준히 개선 중",
  },
  {
    value: "2:1",
    label: "평균 손익비",
    note: "리스크/리워드",
  },
  {
    value: "1년",
    label: "트레이딩 경력",
    note: "성장 중",
  },
  {
    value: "3",
    label: "주요 시장",
    note: "코인 / 코스피 / 나스닥",
  },
];

export function StatsSection() {
  return (
    <section className="px-6 lg:px-16 py-24 border-t border-border">
      <div className="mb-16">
        <span className="text-xs tracking-widest uppercase text-muted-foreground">
          Track Record
        </span>
        <h2 className="text-3xl md:text-4xl font-medium text-foreground mt-4">
          성과 지표
        </h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        {stats.map((stat, index) => (
          <div 
            key={stat.label} 
            className="relative p-6 bg-card border border-border shadow-sm"
          >
            {/* Paper fold effect */}
            <div className="absolute top-0 right-0 w-4 h-4 bg-secondary border-l border-b border-border" 
                 style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }} />
            
            <p className="text-3xl md:text-4xl font-medium text-foreground mb-3">
              {stat.value}
            </p>
            <p className="text-sm font-medium text-foreground mb-1">{stat.label}</p>
            <p className="text-xs text-muted-foreground">{stat.note}</p>
            
            {/* Index number */}
            <span className="absolute bottom-3 right-3 text-xs text-muted-foreground/50">
              0{index + 1}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
