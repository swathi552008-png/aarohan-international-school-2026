import SectionTitle from "@/components/SectionTitle";
import EnquiryForm from "@/components/EnquiryForm";
export default function ContactPage() {
  return <div className="container-page section-space">
    <SectionTitle eyebrow="We are here to help" title="Contact Aarohan" text="Have a question about learning or admissions? Send us an enquiry." />
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="space-y-5">
        <div className="rounded-3xl bg-cream p-7"><h2 className="text-xl font-extrabold text-navy">School information</h2><div className="mt-5 space-y-4 text-slate-600"><p><strong className="text-navy">Address</strong><br/>Aarohan International School, Chennai, Tamil Nadu, India</p><p><strong className="text-navy">Phone</strong><br/>+91 98765 43210</p><p><strong className="text-navy">Email</strong><br/>info@aarohanschool.example</p><p><strong className="text-navy">Office hours</strong><br/>Monday – Friday, 9:00 AM – 4:00 PM</p></div></div>
        <div className="overflow-hidden rounded-3xl border border-slate-200"><iframe title="Map showing Chennai" src="https://www.google.com/maps?q=Chennai,Tamil%20Nadu&output=embed" width="100%" height="280" loading="lazy" className="border-0"></iframe></div>
      </div>
      <div><h2 className="mb-5 text-2xl font-black text-navy">Send an enquiry</h2><EnquiryForm /></div>
    </div>
  </div>;
}
