import BoardDocPage from "@/components/BoardDocPage";
import Link from "next/link";
import { boardMetadata } from "../metadata";

export const metadata = boardMetadata(
  "Board terms of service",
  "Terms for Board, a personal app that runs on its owner's computer.",
  "/board/terms",
);

export default function BoardTermsPage() {
  return (
    <BoardDocPage title="Board terms of service" updated="December 2026">
      <p>
        Board is a personal tool made by Marc-Aurèle Besner for his own use. It is not a service offered to the public and has no
        customers.
      </p>
      <p>
        The software is provided as is, without warranty of any kind. Whoever runs it is responsible for the accounts they
        connect, for following the terms of the services they connect, and for the data stored on their own computer.
      </p>
      <p>
        Board&apos;s handling of Google data is described in the <Link href="/board/privacy">privacy policy</Link>.
      </p>
    </BoardDocPage>
  );
}
