import { Resend } from "resend";

/**
 * Sends a contact message to the configured recipient via Resend.
 */
export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const contactEmail = process.env.CONTACT_EMAIL;

  if (!apiKey || !contactEmail) {
    return Response.json(
      {
        error:
          "버셀(또는 .env)에 RESEND_API_KEY · CONTACT_EMAIL 이 있는지 확인하세요",
      },
      { status: 500 },
    );
  }

  let body: { name?: unknown; message?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "요청 형식이 올바르지 않습니다." },
      { status: 400 },
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !message) {
    return Response.json(
      { error: "이름과 하고 싶은 말을 모두 입력해 주세요." },
      { status: 400 },
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: contactEmail,
      subject: `[연락하기] ${name}님의 메시지`,
      text: `보낸 사람: ${name}\n\n하고 싶은 말:\n${message}`,
    });

    if (error) {
      const status =
        typeof error.statusCode === "number" && error.statusCode >= 400
          ? error.statusCode
          : 500;
      return Response.json({ error: error.message }, { status });
    }

    return Response.json({ id: data?.id });
  } catch (err) {
    return Response.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "메일 전송 중 오류가 발생했습니다.",
      },
      { status: 500 },
    );
  }
}
