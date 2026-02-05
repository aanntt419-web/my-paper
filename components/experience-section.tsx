"use client";

const experiences = [
  {
    period: "2024 — 현재",
    title: "개인 트레이더",
    company: "Independent",
    description: "코인, 코스피, 나스닥 시장에서 기술적 분석과 펀더멘탈 분석을 기반으로 트레이딩. 체계적인 리스크 관리 시스템 구축.",
  },
];

export function ExperienceSection() {
  return (
    <section className="px-6 lg:px-16 py-24 border-t border-border">
      <div className="mb-16">
        <span className="text-xs tracking-widest uppercase text-muted-foreground">
          Experience
        </span>
        <h2 className="text-3xl md:text-4xl font-medium text-foreground mt-4">
          경력
        </h2>
      </div>

      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <div 
            key={exp.title} 
            className="relative p-8 bg-card border border-border shadow-sm"
          >
            {/* Paper clip decoration */}
            <div className="absolute -top-2 left-8 w-6 h-8 border-2 border-muted-foreground/30 rounded-full" 
                 style={{ clipPath: 'polygon(0 50%, 100% 50%, 100% 100%, 0 100%)' }} />
            
            <div className="flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-12">
              <div className="lg:w-32 shrink-0">
                <span className="text-sm text-muted-foreground">{exp.period}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-medium text-foreground mb-2">
                  {exp.title}
                </h3>
                <p className="text-sm text-primary mb-4">{exp.company}</p>
                <p className="text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </div>
            
            <span className="absolute bottom-4 right-4 text-xs text-muted-foreground/40">
              0{index + 1}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
