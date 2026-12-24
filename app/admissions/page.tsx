
const admissionSteps = [
  {
    number: "01",
    title: "Enquiry",
    text: "Contact our admissions team to learn about the school, programmes and admission opportunities.",
  },
  {
    number: "02",
    title: "School Visit",
    text: "Visit our campus and explore the learning environment and facilities.",
  },
  {
    number: "03",
    title: "Application",
    text: "Complete the admission application and submit the required documents.",
  },
  {
    number: "04",
    title: "Admission Confirmation",
    text: "Our admissions team will guide parents through the next steps and confirmation process.",
  },
];

const documents = [
  "Completed application form",
  "Previous academic records, if applicable",
  "Student identification documents",
  "Recent passport-size photographs",
  "Transfer certificate, if applicable",
];

const faqs = [
  {
    question: "How can I apply for admission?",
    answer:
      "Parents can begin by contacting the admissions team and enquiring about the available programmes and application process.",
  },
  {
    question: "Can parents visit the school campus?",
    answer:
      "Yes. Parents can enquire about arranging a campus visit to understand the learning environment and facilities.",
  },
  {
    question: "What documents are required?",
    answer:
      "The required documents may include the application form, previous academic records, identification documents and photographs. The admissions team can confirm the final checklist.",
  },
  {
    question: "How can I get admission updates?",
    answer:
      "Parents can contact the school admissions office for information about application status, availability and important updates.",
  },
];

export default function AdmissionsPage() {
  return (
    <main className="bg-white">

      {/* HERO SECTION */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="container-page">

          <p className="text-sm font-bold tracking-[.3em] text-gold">
            JOIN THE AAROHAN FAMILY
          </p>

          <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight text-navy sm:text-6xl">
            Begin Your Journey.
            <span className="block text-gold">
              Build Your Future.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl leading-8 text-slate-600">
            Every great journey begins with an opportunity.
            Discover the admission process at Aarohan
            International School and take the first step
            towards a brighter future.
          </p>

        </div>
      </section>


      {/* WELCOME SECTION */}
      <section className="section-space bg-white">
        <div className="container-page">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>
              <p className="text-sm font-black tracking-[.25em] text-gold">
                WELCOME TO AAROHAN
              </p>

              <h2 className="mt-5 text-4xl font-black leading-tight text-navy sm:text-5xl">
                Your Child's Future Starts Here
              </h2>

              <p className="mt-6 leading-8 text-slate-600">
                At Aarohan International School, we believe
                every child deserves an opportunity to learn,
                explore and grow.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                Our admission process is designed to help
                parents understand our educational approach,
                learning environment and academic programmes.
              </p>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1100&q=85"
                alt="Students learning in a modern school"
                loading="lazy"
                className="h-[320px] w-full rounded-3xl object-cover shadow-soft sm:h-[420px]"
              />
            </div>

          </div>
        </div>
      </section>


      {/* WHY JOIN AAROHAN */}
      <section className="section-space bg-[#faf8f2]">
        <div className="container-page">

          <div className="text-center">
            <p className="text-sm font-black tracking-[.25em] text-gold">
              THE AAROHAN ADVANTAGE
            </p>

            <h2 className="mt-4 text-4xl font-black text-navy sm:text-5xl">
              Why Join Aarohan?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-600">
              An environment that encourages students to
              discover their strengths and achieve their potential.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {[
              {
                title: "Quality Learning",
                text: "Building strong academic foundations.",
                icon: "✦",
              },
              {
                title: "Creative Thinking",
                text: "Encouraging imagination and innovation.",
                icon: "✧",
              },
              {
                title: "Student Growth",
                text: "Supporting personal and academic development.",
                icon: "★",
              },
              {
                title: "Future Ready",
                text: "Developing essential skills for tomorrow.",
                icon: "◇",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white p-7 text-center shadow-soft transition duration-300 hover:-translate-y-2"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-cream text-3xl text-gold">
                  {item.icon}
                </div>

                <h3 className="mt-5 text-xl font-black text-navy">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.text}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>


      {/* ADMISSION PROCESS */}
      <section className="section-space bg-white">
        <div className="container-page">

          <div className="text-center">
            <p className="text-sm font-black tracking-[.25em] text-gold">
              HOW TO APPLY
            </p>

            <h2 className="mt-4 text-4xl font-black text-navy sm:text-5xl">
              Admission Process
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-600">
              Follow these simple steps to begin your
              admission journey with Aarohan.
            </p>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">

            {admissionSteps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-slate-100 bg-[#faf8f2] p-7"
              >
                <p className="text-4xl font-black text-gold">
                  {step.number}
                </p>

                <h3 className="mt-6 text-xl font-black text-navy">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {step.text}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>


      {/* SCHOOL VISIT */}
      <section className="section-space bg-[#faf8f2]">
        <div className="container-page">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>
              <img
                src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1100&q=85"
                alt="Students and school learning activities"
                loading="lazy"
                className="h-[320px] w-full rounded-3xl object-cover shadow-soft sm:h-[420px]"
              />
            </div>

            <div>
              <p className="text-sm font-black tracking-[.25em] text-gold">
                EXPLORE OUR CAMPUS
              </p>

              <h2 className="mt-5 text-4xl font-black leading-tight text-navy sm:text-5xl">
                Experience Aarohan
              </h2>

              <p className="mt-6 leading-8 text-slate-600">
                A school visit gives parents an opportunity
                to understand the learning environment,
                explore facilities and learn more about
                our educational approach.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                Contact the admissions team to enquire
                about arranging a campus visit.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* DOCUMENT CHECKLIST */}
      <section className="section-space bg-white">
        <div className="container-page">

          <div className="mx-auto max-w-3xl">

            <div className="text-center">
              <p className="text-sm font-black tracking-[.25em] text-gold">
                BEFORE YOU APPLY
              </p>

              <h2 className="mt-4 text-4xl font-black text-navy sm:text-5xl">
                Required Documents
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                The following documents may be requested
                during the admission process.
              </p>
            </div>

            <div className="mt-10 space-y-4 rounded-3xl bg-[#faf8f2] p-7 sm:p-10">

              {documents.map((document) => (
                <div
                  key={document}
                  className="flex items-start gap-4"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-gold">
                    ✓
                  </span>

                  <p className="leading-7 text-slate-700">
                    {document}
                  </p>
                </div>
              ))}

              <p className="border-t border-slate-200 pt-5 text-sm leading-7 text-slate-500">
                Note: The final document requirements will
                be confirmed by the admissions office.
              </p>

            </div>
          </div>
        </div>
      </section>


      {/* FAQ SECTION */}
      <section className="section-space bg-[#faf8f2]">
        <div className="container-page">

          <div className="text-center">
            <p className="text-sm font-black tracking-[.25em] text-gold">
              PARENT INFORMATION
            </p>

            <h2 className="mt-4 text-4xl font-black text-navy sm:text-5xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mx-auto mt-12 max-w-3xl space-y-5">

            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group rounded-2xl bg-white p-6 shadow-soft"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-navy">
                  <span>
                    {faq.question}
                  </span>

                  <span className="text-2xl text-gold transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 leading-8 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}

          </div>
        </div>
      </section>


      {/* FINAL MESSAGE */}
      <section className="bg-navy py-20 text-center text-white">
        <div className="container-page">

          <p className="text-sm font-bold tracking-[.3em] text-amber-300">
            YOUR JOURNEY BEGINS HERE
          </p>

          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-black leading-tight sm:text-5xl">
            Every Child Has a Future.
            <span className="block text-gold">
              Let It Begin at Aarohan.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-blue-100">
            Discover opportunities to learn, grow and
            achieve with Aarohan International School.
          </p>

        </div>
      </section>

    </main>
  );
}
