"use client";

import { useState, type FormEvent } from "react";

const CONSULT_TOPICS = [
  "매입·투자 타당성",
  "꼬마빌딩·상업용",
  "보유 자산 밸류업",
  "포트폴리오 리밸런싱",
];

const BUDGET_RANGES = [
  "10억 미만",
  "10억 – 30억",
  "30억 – 50억",
  "50억 이상",
  "미정 / 상담 후 결정",
];

interface SubmittedInquiry {
  name: string;
  contact: string;
  topic: string;
  budget: string;
  message: string;
}

/** Interactive 1:1 consultation request form with client-side validation and confirmation view. */
export function ConsultationForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [topic, setTopic] = useState(CONSULT_TOPICS[0]);
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [message, setMessage] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || !contact.trim()) {
      setError("성함과 연락처를 입력해 주세요.");
      return;
    }

    if (!agreed) {
      setError("상담 접수를 위해 개인정보 활용 안내에 동의해 주세요.");
      return;
    }

    setError("");
    setSubmitted({
      name: name.trim(),
      contact: contact.trim(),
      topic,
      budget,
      message: message.trim() || "세부 내용은 유선/대면 상담 시 공유 예정",
    });
  }

  function handleReset() {
    setSubmitted(null);
    setName("");
    setContact("");
    setMessage("");
    setAgreed(false);
    setError("");
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-[#0f4c4c]/25 bg-white p-8 shadow-sm sm:p-10">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0f4c4c] text-white">
          ✓
        </div>
        <h3 className="mt-5 text-2xl font-semibold text-[#141a1d]">
          상담 요청 내용이 정리되었습니다
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#4c575d]">
          현재는 데모 화면으로 실제 서버 전송은 연결되어 있지 않습니다. 아래
          입력하신 내용을 확인하시고, 추후 이메일·카카오톡 또는 DB 연동을
          추가하면 바로 실전 접수가 가능합니다.
        </p>

        <dl className="mt-6 space-y-3 rounded-2xl border border-[#e4ded3] bg-[#faf8f4] p-5 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-[#7c7365]">의뢰인</dt>
            <dd className="font-medium text-[#141a1d]">{submitted.name}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#7c7365]">연락처</dt>
            <dd className="font-medium text-[#141a1d]">{submitted.contact}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#7c7365]">상담 분야</dt>
            <dd className="font-medium text-[#0f4c4c]">{submitted.topic}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#7c7365]">예상 규모</dt>
            <dd className="font-medium text-[#141a1d]">{submitted.budget}</dd>
          </div>
          <div className="border-t border-[#e4ded3] pt-3">
            <dt className="text-[#7c7365]">문의 내용</dt>
            <dd className="mt-1 leading-relaxed text-[#141a1d]">
              {submitted.message}
            </dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={handleReset}
          className="mt-6 rounded-full border border-[#0f4c4c] px-5 py-2.5 text-sm font-medium text-[#0f4c4c] transition-colors hover:bg-[#0f4c4c] hover:text-white"
        >
          새 문의 작성하기
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[#e4ded3] bg-white p-8 shadow-sm sm:p-10"
      noValidate
    >
      <h3 className="text-xl font-semibold text-[#141a1d]">
        1:1 맞춤 상담 신청서
      </h3>
      <p className="mt-1.5 text-sm text-[#4c575d]">
        간단한 현황을 남겨주시면 사전 검토 후 맞춤형 상담 일정을 조율합니다.
      </p>

      <div className="mt-6 space-y-5">
        <div>
          <span className="block text-xs font-semibold text-[#4c575d]">
            관심 컨설팅 분야
          </span>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {CONSULT_TOPICS.map((item) => {
              const selected = topic === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTopic(item)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    selected
                      ? "bg-[#0f4c4c] text-white"
                      : "border border-[#e4ded3] bg-[#faf8f4] text-[#4c575d] hover:border-[#0f4c4c]"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="consult-name"
              className="block text-xs font-semibold text-[#4c575d]"
            >
              성함 *
            </label>
            <input
              id="consult-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="홍길동"
              className="mt-1.5 w-full rounded-xl border border-[#e4ded3] bg-[#faf8f4] px-4 py-2.5 text-sm text-[#141a1d] outline-none transition-colors focus:border-[#0f4c4c] focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="consult-contact"
              className="block text-xs font-semibold text-[#4c575d]"
            >
              연락처 또는 이메일 *
            </label>
            <input
              id="consult-contact"
              type="text"
              value={contact}
              onChange={(event) => setContact(event.target.value)}
              placeholder="010-0000-0000"
              className="mt-1.5 w-full rounded-xl border border-[#e4ded3] bg-[#faf8f4] px-4 py-2.5 text-sm text-[#141a1d] outline-none transition-colors focus:border-[#0f4c4c] focus:bg-white"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="consult-budget"
            className="block text-xs font-semibold text-[#4c575d]"
          >
            검토 중인 자산 규모
          </label>
          <select
            id="consult-budget"
            value={budget}
            onChange={(event) => setBudget(event.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#e4ded3] bg-[#faf8f4] px-4 py-2.5 text-sm text-[#141a1d] outline-none transition-colors focus:border-[#0f4c4c] focus:bg-white"
          >
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="consult-message"
            className="block text-xs font-semibold text-[#4c575d]"
          >
            문의 내용 (지역, 물건 유형, 고민 사항 등)
          </label>
          <textarea
            id="consult-message"
            rows={4}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="예: 강남권 중소형 빌딩 매입 검토 중이며 적정 매입가와 임대차 리스크 점검을 원합니다."
            className="mt-1.5 w-full resize-none rounded-xl border border-[#e4ded3] bg-[#faf8f4] px-4 py-3 text-sm text-[#141a1d] outline-none transition-colors focus:border-[#0f4c4c] focus:bg-white"
          />
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 text-xs text-[#4c575d]">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(event) => setAgreed(event.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-[#e4ded3] accent-[#0f4c4c]"
          />
          <span>
            상담 일정 안내 및 사전 자료 검토 목적의 연락처 활용에 동의합니다.
          </span>
        </label>

        {error && (
          <p className="rounded-xl bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-full bg-[#0f4c4c] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0a3535]"
        >
          맞춤 상담 요청하기
        </button>
      </div>
    </form>
  );
}
