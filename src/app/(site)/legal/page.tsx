import Link from "next/link";
export default function LegalCenter() {
  return (<section className="container-x max-w-[760px] py-20"><h1 className="text-5xl">Legal Center</h1><ul className="mt-8 space-y-3 text-lg"><li><Link className="text-brand underline" href="/legal/terms">Terms of Service</Link></li><li><Link className="text-brand underline" href="/legal/privacy">Privacy Policy</Link></li></ul></section>);
}
