import BoardDocPage from "@/components/BoardDocPage";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Board",
  description: "Board is a personal command center that runs on its owner's computer.",
  alternates: { canonical: "/board" },
};

export default function BoardPage() {
  return (
    <BoardDocPage title="Board" updated="December 2026">
      <p>
        Board is a personal command center built and used by Marc-Aurèle Besner. It runs on its owner&apos;s own computer, keeps
        its data in a folder the owner picks, and has no server of its own.
      </p>
      <p>
        It connects to the owner&apos;s own Google accounts (Gmail, Google Calendar, Google Analytics, Search Console, Contacts and
        YouTube) to show their mail, events, site statistics and channel numbers in one place. It is not offered to the public.
      </p>
      <p>
        <Link href="/board/privacy">Privacy policy</Link> · <Link href="/board/terms">Terms of service</Link>
      </p>
    </BoardDocPage>
  );
}
