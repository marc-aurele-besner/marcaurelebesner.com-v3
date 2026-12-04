import BoardDocPage from "@/components/BoardDocPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Board privacy policy",
  description: "What the Board app does with the Google data of its owner.",
  alternates: { canonical: "/board/privacy" },
};

export default function BoardPrivacyPage() {
  return (
    <BoardDocPage title="Board privacy policy" updated="December 2026">
      <p>
        Board is a personal app that runs on its owner&apos;s own computer. This page says what it does with the Google data the
        owner lets it read.
      </p>
      <h2>What it accesses</h2>
      <p>
        With the owner&apos;s consent on Google&apos;s consent screen, Board reads and, where the owner uses the feature, changes
        the owner&apos;s own Gmail (read, send, delete, labels and settings), Google Calendar events, Google Contacts (names and
        pictures for suggestions), Google Analytics and Search Console reports, YouTube channel statistics, and the account&apos;s
        email address and profile picture.
      </p>
      <h2>Where it goes</h2>
      <p>
        The data is fetched straight from Google to the owner&apos;s computer and stored there, in files in a folder the owner
        chose, together with the sign-in tokens. Board has no server and the developer receives nothing. Data is not sold, shared,
        used for advertising or used to train AI models. Where an owner asks an AI assistant to summarise a message, that text is
        sent only to the assistant the owner configured.
      </p>
      <h2>Google API Services User Data Policy</h2>
      <p>
        Board&apos;s use and transfer of information received from Google APIs adheres to the Google API Services User Data
        Policy, including the Limited Use requirements.
      </p>
      <h2>Control and deletion</h2>
      <p>
        The owner can disconnect an account in Board, revoke its access at myaccount.google.com/permissions, or delete the data
        folder at any time.
      </p>
      <h2>Contact</h2>
      <p>Questions: use the form on the contact page of this site.</p>
    </BoardDocPage>
  );
}
