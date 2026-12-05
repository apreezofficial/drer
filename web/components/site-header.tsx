import Link from "next/link";
import { DrerMark } from "./brand";

export default function SiteHeader() {
  return (
    <header className="drer-header">
      <Link href="/auraos" className="drer-header-brand">
        AuraOS
      </Link>
      <Link href="/" className="drer-header-home" aria-label="DRER home">
        <DrerMark />
      </Link>
      <Link href="/get-started" className="drer-header-cta">
        Get started
      </Link>
    </header>
  );
}
