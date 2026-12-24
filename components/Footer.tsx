import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-xl font-black tracking-[.12em]">AAROHAN</p>
          <p className="mt-1 text-xs font-semibold tracking-[.2em] text-amber-300">INTERNATIONAL SCHOOL</p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-blue-100">Learn. Grow. Lead. A welcoming learning community that encourages curiosity, confidence and responsible leadership.</p>
        </div>
        <div>
          <h3 className="font-bold text-amber-300">Quick Links</h3>
          <div className="mt-4 grid gap-2 text-sm text-blue-100">
            <Link href="/">Home</Link><Link href="/about">About Us</Link><Link href="/academics">Academics</Link><Link href="/admissions">Admissions</Link><Link href="/contact">Contact Us</Link>
          </div>
        </div>
        <div>
          <h3 className="font-bold text-amber-300">Contact</h3>
          <p className="mt-4 text-sm leading-7 text-blue-100">Email: info@aarohanschool.example<br />Phone: +91 98765 43210<br />Location: Chennai, Tamil Nadu</p>
        </div>
      </div>
      <div className="border-t border-white/15 py-4 text-center text-xs text-blue-100">© {new Date().getFullYear()} Aarohan International School. Fictional academic project website.</div>
    </footer>
  );
}
