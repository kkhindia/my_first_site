import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6">
      <Image
        src="/profile.jpg"
        alt="김기환"
        width={425}
        height={543}
        preload
        className="h-auto w-48 rounded-2xl shadow-md"
      />
      <h1 className="text-2xl font-semibold">
        안녕하세요 <span className="text-teal-600">김기환</span>입니다
      </h1>
    </main>
  );
}
