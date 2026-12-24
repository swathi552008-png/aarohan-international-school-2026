
const values = [
  {
    title: "Integrity",
    text: "Building honesty, trust and strong character in every learner.",
    icon: "✦",
  },
  {
    title: "Creativity",
    text: "Encouraging students to explore ideas and think differently.",
    icon: "✧",
  },
  {
    title: "Excellence",
    text: "Inspiring every student to achieve their best.",
    icon: "★",
  },
  {
    title: "Respect",
    text: "Creating a community that values kindness and diversity.",
    icon: "◇",
  },
];

const reasons = [
  "Student-focused learning environment",
  "Creative and practical learning experiences",
  "Focus on knowledge and character development",
  "Technology-supported education",
];

export default function AboutPage() {
  return (
    <main className="bg-white">

      {/* HERO SECTION */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="container-page">

          <p className="text-sm font-bold tracking-[.3em] text-gold">
            DISCOVER AAROHAN
          </p>

          <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight text-navy sm:text-6xl">
            More Than Education.
            <span className="block text-gold">
              A Journey of Possibilities.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
            At Aarohan International School, we believe every
            child has the potential to achieve something great.
            We create opportunities for students to learn,
            explore and grow with confidence.
          </p>

        </div>
      </section>


      {/* ABOUT AAROHAN */}
      <section className="section-space bg-white">
        <div className="container-page">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>
              <p className="text-sm font-black tracking-[.25em] text-gold">
                WHO WE ARE
              </p>

              <h2 className="mt-5 text-4xl font-black text-navy sm:text-5xl">
                About Aarohan
              </h2>

              <p className="mt-6 leading-8 text-slate-600">
                Aarohan International School is a learning
                community built around curiosity, creativity
                and excellence.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                Our aim is to provide meaningful educational
                experiences that help students develop knowledge,
                confidence and essential life skills.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                We encourage every learner to discover their
                interests, explore new opportunities and
                prepare for a brighter future.
              </p>
            </div>

            <div>
             
<img
  src="https://static.wixstatic.com/media/c357bf_44951145982844078db89e5e96306646~mv2.jpg/v1/fit/w_1050%2Ch_700%2Cq_90/c357bf_44951145982844078db89e5e96306646~mv2.jpg"
  alt="Modern international school campus courtyard"
  loading="lazy"
  className="h-[320px] w-full rounded-3xl object-cover shadow-soft sm:h-[420px]"
/>

            </div>

          </div>
        </div>
      </section>


      {/* VISION AND MISSION */}
      <section className="section-space bg-[#faf8f2]">
        <div className="container-page">

          <div className="mb-12 text-center">
            <p className="text-sm font-black tracking-[.25em] text-gold">
              OUR PURPOSE
            </p>

            <h2 className="mt-4 text-4xl font-black text-navy sm:text-5xl">
              Vision & Mission
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-600">
              Guiding every student towards knowledge,
              confidence and success.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">

            <div className="rounded-3xl bg-navy p-9 text-white shadow-soft">
              <p className="text-sm font-bold tracking-[.25em] text-amber-300">
                OUR VISION
              </p>

              <h3 className="mt-5 text-3xl font-black">
                Inspire. Explore. Achieve.
              </h3>

              <p className="mt-5 leading-8 text-blue-100">
                To inspire confident, creative and responsible
                learners who are ready to make a positive
                difference in the world.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-9 shadow-soft">
              <p className="text-sm font-bold tracking-[.25em] text-gold">
                OUR MISSION
              </p>

              <h3 className="mt-5 text-3xl font-black text-navy">
                Learning With Purpose.
              </h3>

              <p className="mt-5 leading-8 text-slate-600">
                To provide quality education through engaging
                learning experiences that develop knowledge,
                creativity, character and practical skills.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* CORE VALUES */}
      <section className="section-space bg-white">
        <div className="container-page">

          <div className="text-center">
            <p className="text-sm font-black tracking-[.25em] text-gold">
              WHAT WE BELIEVE
            </p>

            <h2 className="mt-4 text-4xl font-black text-navy sm:text-5xl">
              Our Core Values
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-600">
              The values that guide our students to become
              thoughtful and responsible individuals.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-slate-100 bg-white p-7 text-center shadow-soft transition duration-300 hover:-translate-y-2 hover:shadow-lg"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-cream text-3xl text-gold">
                  {value.icon}
                </div>

                <h3 className="mt-5 text-xl font-black text-navy">
                  {value.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {value.text}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>


      {/* WHY CHOOSE AAROHAN */}
      <section className="section-space bg-[#faf8f2]">
        <div className="container-page">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>
              <p className="text-sm font-black tracking-[.25em] text-gold">
                THE AAROHAN DIFFERENCE
              </p>

              <h2 className="mt-5 text-4xl font-black leading-tight text-navy sm:text-5xl">
                Why Choose Aarohan?
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                We believe education is more than textbooks.
                It is about discovering abilities, building
                confidence and preparing students for life.
              </p>

              <div className="mt-7 space-y-5">
                {reasons.map((reason) => (
                  <div key={reason} className="flex items-start gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-gold">
                      ✓
                    </span>

                    <p className="font-semibold leading-7 text-slate-700">
                      {reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1100&q=85"
                alt="Students learning in a classroom"
                loading="lazy"
                className="h-[320px] w-full rounded-3xl object-cover shadow-soft sm:h-[420px]"
              />
            </div>

          </div>
        </div>
      </section>


      {/* FINAL MESSAGE */}
      <section className="bg-navy py-20 text-center text-white">
        <div className="container-page">

          <p className="text-sm font-bold tracking-[.3em] text-amber-300">
            THE AAROHAN JOURNEY
          </p>

          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-black leading-tight sm:text-5xl">
            Learn Beyond Limits.
            <span className="block text-gold">
              Lead With Purpose.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-blue-100">
            Empowering every learner with knowledge,
            creativity and confidence to shape a brighter future.
          </p>

        </div>
      </section>

    </main>
  );
}
