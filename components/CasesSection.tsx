"use client";

import { useState } from "react";
import { CASE_SCENARIOS, type CaseScenario } from "@/lib/consulting-data";

const FILTER_OPTIONS: Array<{
  value: "all" | CaseScenario["category"];
  label: string;
}> = [
  { value: "all", label: "전체 보기" },
  { value: "commercial", label: "상업용·꼬마빌딩" },
  { value: "buy", label: "매입·투자 자문" },
  { value: "value-up", label: "매각·밸류업" },
  { value: "portfolio", label: "자산 포트폴리오" },
];

/** Filterable showcase of representative real estate advisory scenarios. */
export function CasesSection() {
  const [filter, setFilter] = useState<"all" | CaseScenario["category"]>("all");

  const visibleCases =
    filter === "all"
      ? CASE_SCENARIOS
      : CASE_SCENARIOS.filter((item) => item.category === filter);

  return (
    <section id="cases" className="border-t border-[#e4ded3] bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#b08d57]">
              ADVISORY SCENARIOS
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#141a1d] sm:text-4xl">
              상황별 자문 접근 방식
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#4c575d]">
              실제 부동산 의사결정에서 마주하는 복합적인 문제를 어떤 기준으로
              해결하는지 대표적인 자문 시나리오로 확인해 보세요.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="자문 유형 필터"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option.value)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#0f4c4c] text-white"
                      : "border border-[#e4ded3] bg-[#faf8f4] text-[#4c575d] hover:border-[#0f4c4c] hover:text-[#0f4c4c]"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {visibleCases.map((scenario) => (
            <article
              key={scenario.id}
              className="flex flex-col justify-between rounded-3xl border border-[#e4ded3] bg-[#faf8f4] p-7 transition-shadow hover:shadow-md"
            >
              <div>
                <span className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#0f4c4c] shadow-2xs">
                  {scenario.tag}
                </span>
                <h3 className="mt-4 text-xl font-semibold leading-snug text-[#141a1d]">
                  {scenario.title}
                </h3>

                <dl className="mt-6 space-y-4 text-sm">
                  <div className="border-l-2 border-[#d4cbbd] pl-4">
                    <dt className="text-xs font-semibold text-[#7c7365]">
                      핵심 과제
                    </dt>
                    <dd className="mt-1 leading-relaxed text-[#4c575d]">
                      {scenario.challenge}
                    </dd>
                  </div>
                  <div className="border-l-2 border-[#0f4c4c] pl-4">
                    <dt className="text-xs font-semibold text-[#0f4c4c]">
                      분석 및 자문 방향
                    </dt>
                    <dd className="mt-1 leading-relaxed text-[#141a1d]">
                      {scenario.approach}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 rounded-2xl border border-[#e4ded3] bg-white px-4 py-3.5">
                <p className="text-xs font-semibold text-[#b08d57]">기대 방향</p>
                <p className="mt-1 text-sm font-medium text-[#141a1d]">
                  {scenario.outcomeFocus}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
