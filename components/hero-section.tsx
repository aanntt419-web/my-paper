"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 lg:px-16 py-20 relative">
      {/* Paper texture overlay */}
      <div className="absolute inset-0 opacity-30 pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIj48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuOCIgbnVtT2N0YXZlcz0iNCIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNub2lzZSkiIG9wYWNpdHk9IjAuMDUiLz48L3N2Zz4=')]" />
      
      <div className="max-w-3xl relative">
        <div className="mb-12">
          <span className="inline-block px-3 py-1 text-xs tracking-widest uppercase text-muted-foreground border-b border-border">
            Trader & Analyst
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-medium tracking-tight mb-8 text-balance text-foreground">
          이동건
        </h1>
        
        <div className="w-16 h-px bg-foreground/30 mb-8" />
        
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl mb-12">
          기술적 분석과 펀더멘탈 분석을 기반으로 코인, 코스피, 나스닥 시장에서 
          체계적인 리스크 관리와 함께 트레이딩하고 있습니다.
        </p>

        <div className="flex flex-wrap gap-4">
          <Button size="lg" className="gap-2 rounded-none shadow-md">
            Contact Me
            <ArrowRight className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="lg" className="gap-2 bg-transparent rounded-none border-foreground/20">
            View About
          </Button>
        </div>
      </div>

      {/* Decorative corner elements */}
      <div className="absolute top-24 right-8 lg:right-16 w-px h-20 bg-border" />
      <div className="absolute top-24 right-8 lg:right-16 w-20 h-px bg-border" />
      <div className="absolute bottom-8 left-8 lg:left-16 w-px h-20 bg-border" />
      <div className="absolute bottom-8 left-8 lg:left-16 w-20 h-px bg-border" />
    </section>
  );
}
