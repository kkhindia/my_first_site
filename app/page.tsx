import Image from "next/image";
import { CasesSection } from "@/components/CasesSection";
import { ConsultationForm } from "@/components/ConsultationForm";
import { Navbar } from "@/components/Navbar";
import { QuickContactSection } from "@/components/QuickContactSection";
import { ServicesSection } from "@/components/ServicesSection";
import {
  HERO_PILLARS,
  PRINCIPLES,
  PROCESS_STEPS,
  SITE_CONFIG,
} from "@/lib/consulting-data";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#faf8f4] text-[#141a1d]">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="bg-architectural-grid relative overflow-hidden border-b border-[#e4ded3]">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-12 md:grid-cols-12 md:py-16 lg:gap-12 lg:py-20">
            <div className="md:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d9d0c1] bg-white/85 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#0f4c4c]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#b08d57]" />
                {SITE_CONFIG.heroEyebrow}
              </div>

              <h1 className="mt-5 text-3xl font-semibold leading-[1.22] tracking-tight text-[#141a1d] sm:text-4xl lg:text-5xl">
                {SITE_CONFIG.heroTitleLine1}
                <br />
                <span className="text-[#0f4c4c]">{SITE_CONFIG.heroTitleLine2}</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4c575d] lg:text-lg">
                {SITE_CONFIG.heroDescription}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#contact"
                  className="rounded-full bg-[#0f4c4c] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0a3535]"
                >
                  1:1 맞춤 상담 예약
                </a>
                <a
                  href="#services"
                  className="rounded-full border border-[#d6cdbe] bg-white px-7 py-3.5 text-sm font-semibold text-[#141a1d] transition-colors hover:border-[#0f4c4c] hover:text-[#0f4c4c]"
                >
                  컨설팅 분야 살펴보기
                </a>
              </div>

              <div className="mt-10 grid gap-5 border-t border-[#e4ded3] pt-7 sm:grid-cols-3">
                {HERO_PILLARS.map((pillar) => (
                  <div key={pillar.label} className="space-y-1.5">
                    <p className="text-xs font-semibold text-[#b08d57]">
                      {pillar.label}
                    </p>
                    <p className="text-sm leading-snug font-medium text-[#141a1d]">
                      {pillar.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Consultant Portrait Card */}
            <div className="md:col-span-5">
              <div className="relative mx-auto max-w-sm rounded-3xl border border-[#e4ded3] bg-white p-5 shadow-lg shadow-[#141a1d]/5">
                <div className="relative overflow-hidden rounded-2xl bg-[#f2eee6]">
                  <Image
                    src="/profile.jpg"
                    alt={`${SITE_CONFIG.consultantName} ${SITE_CONFIG.consultantTitle}`}
                    width={425}
                    height={543}
                    preload
                    className="h-auto w-full object-cover object-top"
                  />
                </div>

                <div className="mt-5 flex items-end justify-between gap-4 border-t border-[#e4ded3] pt-4">
                  <div>
                    <p className="text-xs font-medium tracking-wider text-[#b08d57]">
                      PRINCIPAL ADVISOR
                    </p>
                    <p className="mt-1 text-xl font-semibold text-[#141a1d]">
                      {SITE_CONFIG.consultantName}{" "}
                      <span className="text-sm font-medium text-[#4c575d]">
                        {SITE_CONFIG.consultantTitle}
                      </span>
                    </p>
                  </div>
                  <span className="rounded-full bg-[#0f4c4c]/10 px-3 py-1 text-xs font-semibold text-[#0f4c4c]">
                    사전 예약제
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Services */}
        <ServicesSection />

        {/* Consulting Process */}
        <section id="process" className="border-t border-[#e4ded3] bg-[#faf8f4] py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#b08d57]">
                CONSULTING PROCESS
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#141a1d] sm:text-4xl">
                체계적인 4단계 자문 프로세스
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4c575d]">
                막연한 추천이 아닌 명확한 분석 기준과 검증 절차를 거쳐 고객이
                납득할 수 있는 실행 전략을 도출합니다.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="flex flex-col rounded-3xl border border-[#e4ded3] bg-white p-7"
                >
                  <span className="text-xs font-bold tracking-[0.2em] text-[#b08d57]">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-[#141a1d]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4c575d]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Advisory Scenarios */}
        <CasesSection />

        {/* Consultant Philosophy */}
        <section
          id="about"
          className="border-t border-[#e4ded3] bg-[#0f4c4c] py-24 text-white"
        >
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#d9c39e]">
                ADVISORY PHILOSOPHY
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-snug tracking-tight sm:text-4xl">
                단기 유행보다
                <br />
                오래 버티는 자산 구조를
                <br />
                고민합니다
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-white/80">
                부동산은 한 번의 결정이 수년 이상의 현금흐름과 자산 건전성을
                좌우합니다. 김기환 부동산 컨설팅은 고객과 같은 방향을 바라보는
                독립 자문 파트너로서, 숫자와 현장으로 검증된 해답만 제안합니다.
              </p>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {PRINCIPLES.map((principle) => (
                <div
                  key={principle.number}
                  className="rounded-3xl border border-white/15 bg-white/5 p-7 backdrop-blur-xs"
                >
                  <div className="flex items-start gap-5">
                    <span className="text-sm font-semibold tracking-widest text-[#d9c39e]">
                      {principle.number}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {principle.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/80">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Consultation & Contact */}
        <section id="contact" className="border-t border-[#e4ded3] bg-[#faf8f4] py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#b08d57]">
                CONTACT &amp; INQUIRY
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#141a1d] sm:text-4xl">
                부동산 의사결정이
                <br />
                필요한 순간, 함께합니다
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4c575d]">
                매입 전 최종 점검부터 보유 자산의 수익 개선까지, 현재 상황을
                간단히 남겨주시면 1:1 맞춤형으로 안내해 드립니다.
              </p>

              <div className="mt-8 space-y-4 rounded-3xl border border-[#e4ded3] bg-white p-7">
                <div>
                  <p className="text-xs font-semibold text-[#7c7365]">
                    대표 전화
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#141a1d]">
                    {SITE_CONFIG.contact.phone}
                  </p>
                </div>
                <div className="border-t border-[#e4ded3] pt-4">
                  <p className="text-xs font-semibold text-[#7c7365]">이메일</p>
                  <p className="mt-1 text-sm font-medium text-[#141a1d]">
                    {SITE_CONFIG.contact.email}
                  </p>
                </div>
                <div className="border-t border-[#e4ded3] pt-4">
                  <p className="text-xs font-semibold text-[#7c7365]">
                    오피스 위치
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#141a1d]">
                    {SITE_CONFIG.contact.office}
                  </p>
                </div>
                <div className="border-t border-[#e4ded3] pt-4">
                  <p className="text-xs font-semibold text-[#7c7365]">
                    상담 시간
                  </p>
                  <p className="mt-1 text-sm text-[#4c575d]">
                    {SITE_CONFIG.contact.hours}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ConsultationForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e4ded3] bg-white py-10">
        <QuickContactSection />

        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-6 text-xs text-[#7c7365] sm:flex-row sm:items-center">
          <div>
            <p className="font-semibold text-[#141a1d]">
              {SITE_CONFIG.brandName}
            </p>
            <p className="mt-1">
              {SITE_CONFIG.brandEnglish} · 대표 컨설턴트 {SITE_CONFIG.consultantName}
            </p>
          </div>
          <p>© 2026 {SITE_CONFIG.brandName}. All rights reserved.</p>
        </div>
        <p className="mx-auto mt-6 max-w-6xl px-6 text-center text-sm font-medium text-[#C84726]">
          [오늘 처음 인터넷에 사이트를 올렸어요!]
        </p>
      </footer>
    </div>
  );
}
