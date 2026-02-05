"use client";

import { Mail, Twitter, ArrowUpRight } from "lucide-react";

const socials = [
  {
    name: "Email",
    handle: "donggun@trader.com",
    href: "mailto:donggun@trader.com",
    icon: Mail,
  },
  {
    name: "Twitter / X",
    handle: "@donggun_trader",
    href: "https://twitter.com",
    icon: Twitter,
  },
];

export function ContactSection() {
  return (
    <section className="px-6 lg:px-16 py-24 border-t border-border">
      <div className="max-w-2xl">
        <span className="text-xs tracking-widest uppercase text-muted-foreground">
          Contact
        </span>
        <h2 className="text-3xl md:text-4xl font-medium text-foreground mt-4 mb-4">
          연락처
        </h2>
        <p className="text-muted-foreground mb-12">
          트레이딩 전략이나 협업에 관한 문의사항이 있으시면 언제든 연락주세요.
        </p>

        <div className="space-y-4">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-5 bg-card border border-border shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4">
                <social.icon className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">{social.name}</p>
                  <p className="text-xs text-muted-foreground">{social.handle}</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
