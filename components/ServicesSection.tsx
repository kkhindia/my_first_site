"use client";

import { useState } from "react";
import { SERVICES, type ServiceItem } from "@/lib/consulting-data";

function ServiceIcon({ category }: { category: ServiceItem["category"] }) {
  switch (category) {
    case "buy":
      return (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M14.8 9.2l-2 4.8-4.8 2 2-4.8 4.8-2z" />
        </svg>
      );
    case "commercial":
      return (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 21h16" />
          <path d="M6 21V5l6-2v18" />
          <path d="M12 9h6v12" />
          <path d="M9 9h0M9 13h0M9 17h0M15 13h0M15 17h0" />
        </svg>
      );
    case "value-up":
      return (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 17l6-6 4 4 8-8" />
          <path d="M17 7h4v4" />
        </svg>
      );
    case "portfolio":
      return (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="4" width="8" height="7" rx="1.5" />
          <rect x="13" y="4" width="8" height="10" rx="1.5" />
          <rect x="3" y="13" width="8" height="7" rx="1.5" />
          <rect x="13" y="16" width="8" height="4" rx="1.5" />
        </svg>
      );
  }
}

/** Interactive advisory services showcase with selectable detail view. */
export function ServicesSection() {
  const [selectedId, setSelectedId] = useState<string>(SERVICES[0].id);
  const activeService =
    SERVICES.find((service) => service.id === selectedId) ?? SERVICES[0];

  return (
    <section id="services" className="border-t border-[#e4ded3] bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#b08d57]">
              ADVISORY AREAS
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#141a1d] sm:text-4xl">
              핵심 부동산 컨설팅 분야
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4c575d]">
            단순 중개나 일회성 시세 확인을 넘어, 고객의 자산 목적과 자금 구조에
            부합하는 의사결정 근거를 제공합니다.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {SERVICES.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setSelectedId(service.id)}
                  className={`flex items-start gap-4 rounded-2xl border p-5 text-left transition-all ${
                    isSelected
                      ? "border-[#0f4c4c] bg-[#0f4c4c] text-white shadow-md"
                      : "border-[#e4ded3] bg-[#faf8f4] text-[#141a1d] hover:border-[#b08d57]"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      isSelected
                        ? "bg-white/15 text-white"
                        : "bg-white text-[#0f4c4c] shadow-2xs"
                    }`}
                  >
                    <ServiceIcon category={service.category} />
                  </span>
                  <div className="min-w-0">
                    <span
                      className={`text-xs font-medium ${
                        isSelected ? "text-[#d9c39e]" : "text-[#7c7365]"
                      }`}
                    >
                      {service.categoryLabel}
                    </span>
                    <h3 className="mt-1 text-base font-semibold">
                      {service.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-3xl border border-[#e4ded3] bg-[#faf8f4] p-8 sm:p-10 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4ded3] pb-6">
              <div>
                <span className="inline-flex items-center rounded-full bg-[#0f4c4c]/10 px-3 py-1 text-xs font-semibold text-[#0f4c4c]">
                  {activeService.categoryLabel}
                </span>
                <h3 className="mt-3 text-2xl font-semibold text-[#141a1d]">
                  {activeService.title}
                </h3>
              </div>
              <a
                href="#contact"
                className="rounded-full border border-[#0f4c4c] px-4 py-2 text-xs font-semibold text-[#0f4c4c] transition-colors hover:bg-[#0f4c4c] hover:text-white"
              >
                이 분야 상담하기
              </a>
            </div>

            <p className="mt-6 text-base leading-relaxed text-[#4c575d]">
              {activeService.summary}
            </p>

            <div className="mt-8">
              <h4 className="text-xs font-semibold tracking-[0.14em] text-[#7c7365]">
                주요 자문 산출물 · CHECKLIST
              </h4>
              <ul className="mt-4 space-y-3">
                {activeService.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl bg-white px-4 py-3.5 text-sm text-[#141a1d] shadow-2xs"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0f4c4c] text-[11px] text-white">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 rounded-2xl border border-[#e4ded3] bg-white px-5 py-4">
              <p className="text-xs font-semibold text-[#b08d57]">추천 대상</p>
              <p className="mt-1 text-sm text-[#141a1d]">
                {activeService.recommendedFor}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
