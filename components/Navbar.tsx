"use client";

import { useState } from "react";
import { SITE_CONFIG } from "@/lib/consulting-data";

const NAV_LINKS = [
  { href: "#services", label: "컨설팅 분야" },
  { href: "#process", label: "진행 프로세스" },
  { href: "#cases", label: "자문 시나리오" },
  { href: "#about", label: "컨설턴트 소개" },
];

/** Sticky site header with desktop navigation and mobile drawer toggle. */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e4ded3]/90 bg-[#faf8f4]/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6">
        <a href="#" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0f4c4c] text-sm font-semibold tracking-wider text-white transition-colors group-hover:bg-[#0a3535]">
            KH
          </span>
          <div className="flex flex-col">
            <span className="text-base font-semibold tracking-tight text-[#141a1d]">
              {SITE_CONFIG.brandName}
            </span>
            <span className="text-[10px] font-medium tracking-[0.18em] text-[#7c7365]">
              REAL ESTATE ADVISORY
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="주 메뉴">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#4c575d] transition-colors hover:text-[#0f4c4c]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-[#0f4c4c] px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-all hover:bg-[#0a3535]"
          >
            1:1 상담 신청
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#e4ded3] bg-white text-[#141a1d] md:hidden"
          aria-expanded={mobileOpen}
          aria-label="메뉴 열기"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
          >
            {mobileOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#e4ded3] bg-[#faf8f4] px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="모바일 메뉴">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-2 text-sm font-medium text-[#141a1d] hover:bg-[#f2eee6]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-full bg-[#0f4c4c] px-5 py-2.5 text-center text-sm font-medium text-white"
            >
              1:1 상담 신청
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
