"use client";

import { useState, type FormEvent } from "react";

type SubmitStatus =
  | { type: "idle" }
  | { type: "success"; text: string }
  | { type: "error"; text: string };

/** Simple bottom contact box that emails the site owner via /api/send. */
export function QuickContactSection() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>({ type: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setStatus({ type: "idle" });

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, message }),
      });

      const data = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (response.ok) {
        setStatus({ type: "success", text: "보냈어요!" });
        setName("");
        setMessage("");
        return;
      }

      setStatus({
        type: "error",
        text:
          data?.error ?? `메일 전송에 실패했습니다. (HTTP ${response.status})`,
      });
    } catch (err) {
      setStatus({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "요청을 보내는 중 오류가 발생했습니다.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <section
      id="quick-contact"
      aria-labelledby="quick-contact-heading"
      className="mx-auto mb-10 max-w-2xl px-6"
    >
      <div className="rounded-3xl border border-[#e4ded3] bg-[#faf8f4] p-7 shadow-sm sm:p-8">
        <h2
          id="quick-contact-heading"
          className="text-xl font-semibold text-[#141a1d]"
        >
          연락하기
        </h2>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
          <div>
            <label
              htmlFor="quick-contact-name"
              className="block text-xs font-semibold text-[#4c575d]"
            >
              이름
            </label>
            <input
              id="quick-contact-name"
              name="name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="이름을 입력해 주세요"
              className="mt-1.5 w-full rounded-xl border border-[#e4ded3] bg-white px-4 py-2.5 text-sm text-[#141a1d] outline-none transition-colors focus:border-[#0f4c4c]"
            />
          </div>

          <div>
            <label
              htmlFor="quick-contact-message"
              className="block text-xs font-semibold text-[#4c575d]"
            >
              하고 싶은 말
            </label>
            <textarea
              id="quick-contact-message"
              name="message"
              rows={3}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="하고 싶은 말을 남겨주세요"
              className="mt-1.5 w-full resize-none rounded-xl border border-[#e4ded3] bg-white px-4 py-3 text-sm text-[#141a1d] outline-none transition-colors focus:border-[#0f4c4c]"
            />
          </div>

          {status.type === "success" && (
            <p
              role="status"
              className="rounded-xl bg-[#0f4c4c]/10 px-4 py-2.5 text-sm font-medium text-[#0f4c4c]"
            >
              {status.text}
            </p>
          )}

          {status.type === "error" && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700"
            >
              {status.text}
            </p>
          )}

          <button
            type="submit"
            disabled={sending}
            className="w-full rounded-full bg-[#0f4c4c] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0a3535] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {sending ? "보내는 중..." : "보내기"}
          </button>
        </form>
      </div>
    </section>
  );
}
