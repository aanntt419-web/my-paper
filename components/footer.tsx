"use client";

export function Footer() {
  return (
    <footer className="px-6 lg:px-16 py-12 border-t border-border">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <p className="text-sm text-foreground font-medium mb-1">
            이동건
          </p>
          <p className="text-xs text-muted-foreground">
            2024. All rights reserved.
          </p>
        </div>
        <p className="text-xs text-muted-foreground max-w-sm text-left md:text-right leading-relaxed">
          본 웹사이트의 정보는 투자 조언이 아닙니다. 
          투자에 따른 책임은 본인에게 있습니다.
        </p>
      </div>
    </footer>
  );
}
