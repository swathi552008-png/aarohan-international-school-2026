
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";

const highlights = [
  { no: "01", title: "Purposeful Learning", text: "Building knowledge through curiosity, exploration and meaningful experiences." },
  { no: "02", title: "Individual Potential", text: "Recognising every learner's unique interests, abilities and aspirations." },
  { no: "03", title: "Global Perspective", text: "Encouraging open-minded thinking and responsible citizenship." },
  { no: "04", title: "Future Skills", text: "Developing creativity, communication and problem-solving abilities." },
];

const programmes = [
  { number: "01", stage: "FOUNDATION", title: "Early Years", text: "A joyful beginning through play, discovery and exploration." },
  { number: "02", stage: "PRIMARY", title: "Primary Education", text: "Building strong foundations in knowledge and essential skills." },
  { number: "03", stage: "SECONDARY", title: "Secondary Education", text: "Encouraging independent thinking and deeper understanding." },
];

const campus = [
  { title: "Learning Spaces", text: "An environment designed to encourage interaction and discovery.", image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85" },
  { title: "Reading & Research", text: "Spaces that inspire imagination, knowledge and curiosity.", image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=85" },
  { title: "Sports & Recreation", text: "Opportunities to explore teamwork and active participation.", image: "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=900&q=85" },
];

const activities = [
  { title: "Arts & Creativity", image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=85" },
  { title: "Sports & Fitness", image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=85" },
  { title: "Music & Expression", image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=85" },
];

export default function HomePage() {
  return (
    <main className="bg-white">

      {/* 01 HERO BANNER */}
      <section className="relative overflow-hidden bg-cream">
        <div className="container-page grid min-h-[560px] items-center gap-10 py-14 lg:grid-cols-2">

          {/* LEFT CONTENT */}
          <div className="max-w-xl">
            <p className="eyebrow">
              AAROHAN INTERNATIONAL SCHOOL
            </p>

            <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight text-navy sm:text-5xl">
              Learn Beyond Limits.
              <span className="block text-gold">Lead With Purpose.</span>
            </h1>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Empowering every learner with knowledge, creativity and
              confidence to shape a brighter future.
            </p>

            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="rounded-full bg-navy px-7 py-3 font-bold text-white transition hover:bg-blue-900"
              >
                Discover Aarohan →
              </Link>

              <Link
                href="/admissions"
                className="rounded-full border border-navy/20 bg-white px-7 py-3 font-bold text-navy transition hover:border-gold"
              >
                Admissions
              </Link>
            </div>

            <p className="mt-7 text-xs font-bold tracking-[.3em] text-slate-500">
              LEARN · GROW · LEAD
            </p>
          </div>

          {/* RIGHT SCHOOL IMAGE - UNCHANGED */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=90"
              alt="Modern school campus building"
              className="h-[350px] w-full rounded-3xl object-cover shadow-soft sm:h-[450px]"
            />
          </div>

        </div>
      </section>

      
{/* 02 WELCOME */}
<section className="section-space container-page">
  <div className="max-w-4xl mx-auto">

    <p className="eyebrow">WELCOME TO AAROHAN</p>

    <h2 className="mt-5 text-4xl font-black leading-tight text-navy sm:text-5xl">
      A place where potential finds its direction.
    </h2>

    <p className="mt-6 leading-8 text-slate-600">
      At Aarohan International School, we believe education
      is a journey of discovery. A journey that encourages
      learners to explore their interests, develop their
      abilities and approach the future with confidence.
    </p>

    <p className="mt-4 leading-8 text-slate-600">
      We aim to nurture curiosity, creativity and character
      through a supportive and engaging learning environment.
    </p>

    <Link href="/about" className="mt-8 inline-block font-bold text-gold hover:text-navy">
      Explore Our Story →
    </Link>

  </div>
</section>


      {/* 03 SCHOOL AT A GLANCE */}
      <section className="bg-navy py-20 text-white">
        <div className="container-page">

          <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-end">
            <div>
              <p className="eyebrow text-amber-300">THE SCHOOL</p>
              <h2 className="mt-4 text-4xl font-black">Aarohan at a Glance</h2>
            </div>

            <p className="leading-8 text-blue-100">
              A learning community shaped by curiosity, opportunity,
              integrity and a commitment to continuous growth.
            </p>
          </div>

          <div className="mt-12 grid gap-0 border-t border-white/20 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "Our Vision", "Inspiring possibilities."],
              ["02", "Our Mission", "Learning with purpose."],
              ["03", "Our Values", "Character and integrity."],
              ["04", "Our Community", "Growing together."],
            ].map(([n, title, desc]) => (
              <div key={n} className="border-b border-white/20 py-8 sm:border-r sm:px-6 lg:first:pl-0">
                <p className="text-sm font-bold text-gold">{n}</p>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm text-blue-100">{desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 04 BEST OF AAROHAN */}
      <section className="section-space container-page">
        <SectionTitle
          eyebrow="OUR DIFFERENCE"
          title="The Best of Aarohan"
          text="The ideas and values that shape our approach to education."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <article key={item.no} className="group border-t-2 border-gold bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <p className="text-3xl font-black text-gold/60">{item.no}</p>
              <h3 className="mt-7 text-xl font-extrabold text-navy">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 05 ACADEMIC PROGRAMMES */}
      <section className="bg-[#faf8f2] py-20">
        <div className="container-page">

          <SectionTitle
            eyebrow="ACADEMIC PATHWAYS"
            title="Academic Programmes"
            text="A learning journey that supports development at every stage."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {programmes.map((item) => (
              <article key={item.number} className="group rounded-3xl bg-white p-8 shadow-soft transition hover:-translate-y-2 hover:shadow-xl">

                <div className="flex justify-between">
                  <span className="text-xs font-black tracking-widest text-gold">{item.stage}</span>
                  <span className="text-2xl font-black text-slate-200">{item.number}</span>
                </div>

                <h3 className="mt-8 text-2xl font-black text-navy">{item.title}</h3>
                <p className="mt-4 leading-7 text-slate-600">{item.text}</p>

                <Link href="/academics" className="mt-7 inline-block font-bold text-navy transition group-hover:text-gold">
                  Discover Programme →
                </Link>

              </article>
            ))}
          </div>

        </div>
      </section>

      {/* 06 CAMPUS & FACILITIES */}
      <section className="section-space container-page">

        <SectionTitle
          eyebrow="OUR ENVIRONMENT"
          title="Campus & Facilities"
          text="Spaces that encourage learning, interaction and exploration."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {campus.map((item) => (
            <article key={item.title} className="group overflow-hidden rounded-3xl bg-white shadow-soft">

              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-64 w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-extrabold text-navy">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
              </div>

            </article>
          ))}
        </div>

      </section>

      {/* 07 INNOVATION & TECHNOLOGY */}
      <section className="bg-navy py-20 text-white">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">

          <div>
            <p className="eyebrow text-amber-300">THINK BEYOND</p>

            <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">
              Innovation shapes the future.
            </h2>

            <p className="mt-6 leading-8 text-blue-100">
              Technology creates opportunities to explore, experiment
              and develop new perspectives. We believe in purposeful
              digital learning that supports creativity and understanding.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Digital learning and exploration",
                "Creative problem-solving",
                "Curiosity and experimentation",
              ].map((x) => (
                <p key={x} className="font-semibold">
                  <span className="mr-3 text-gold">✦</span>{x}
                </p>
              ))}
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=85"
            alt="Technology and innovation"
            className="h-[370px] w-full rounded-3xl object-cover"
          />

        </div>
      </section>

      {/* 08 STUDENT LIFE */}
      <section className="section-space container-page">

        <SectionTitle
          eyebrow="BEYOND CLASSROOMS"
          title="Student Life & Activities"
          text="Discovering interests, expressing creativity and learning together."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {activities.map((item, i) => (
            <article key={item.title} className="group relative overflow-hidden rounded-3xl">

              <img
                src={item.image}
                alt={item.title}
                className="h-[360px] w-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-transparent to-transparent" />

              <div className="absolute bottom-7 left-7">
                <p className="text-xs font-bold tracking-widest text-amber-300">ACTIVITY 0{i + 1}</p>
                <h3 className="mt-2 text-2xl font-black text-white">{item.title}</h3>
              </div>

            </article>
          ))}
        </div>

      </section>

      {/* 09 ACHIEVEMENTS */}
      <section className="bg-[#faf8f2] py-20">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">

          <div>
            <p className="eyebrow">MILESTONES & RECOGNITION</p>

            <h2 className="mt-5 text-4xl font-black text-navy sm:text-5xl">
              Every achievement begins with an opportunity.
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              This space celebrates the dedication, progress and
              accomplishments of our students and school community.
            </p>
          </div>

          <div className="rounded-3xl border border-gold/30 bg-white p-10 shadow-soft">
            <span className="text-5xl text-gold">✧</span>

            <h3 className="mt-6 text-2xl font-black text-navy">
              Celebrating excellence
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              Official awards, competition results and verified school
              milestones can be showcased here.
            </p>
          </div>

        </div>
      </section>

      {/* 10 LATEST NEWS & EVENTS */}
      <section className="section-space container-page">

        <SectionTitle
          eyebrow="WHAT'S HAPPENING"
          title="Latest News & Events"
          text="Updates, announcements and memorable moments from our school community."
        />

        <div className="grid gap-6 md:grid-cols-2">

          <article className="rounded-3xl border border-slate-100 p-8 shadow-soft transition hover:shadow-xl">
            <span className="text-xs font-black tracking-widest text-gold">SCHOOL NEWS</span>

            <h3 className="mt-5 text-2xl font-black text-navy">
              Stories from Aarohan
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              School news and announcements can be featured in this space.
            </p>

            <Link href="/contact" className="mt-7 inline-block font-bold text-navy">
              Explore Updates →
            </Link>
          </article>

          <article className="rounded-3xl border border-slate-100 p-8 shadow-soft transition hover:shadow-xl">
            <span className="text-xs font-black tracking-widest text-gold">EVENTS & ACTIVITIES</span>

            <h3 className="mt-5 text-2xl font-black text-navy">
              Moments that bring us together
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              Upcoming school events and community activities can be presented here.
            </p>

            <Link href="/contact" className="mt-7 inline-block font-bold text-navy">
              Stay Connected →
            </Link>
          </article>

        </div>
      </section>

      {/* 11 ADMISSION ENQUIRY */}
      <section className="relative overflow-hidden bg-navy py-20 text-white">
        <div className="container-page relative z-10 grid items-center gap-8 md:grid-cols-[1fr_auto]">

          <div>
            <p className="eyebrow text-amber-300">YOUR JOURNEY STARTS HERE</p>

            <h2 className="mt-5 max-w-2xl text-4xl font-black leading-tight sm:text-5xl">
              Give your child's dreams a place to grow.
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-blue-100">
              Connect with Aarohan International School to learn
              more about our educational approach and admissions.
            </p>
          </div>

          <Link href="/admissions" className="rounded-full bg-gold px-8 py-4 text-center font-bold text-navy transition hover:-translate-y-1 hover:bg-amber-400">
            Admission Enquiry →
          </Link>

        </div>
      </section>

    </main>
  );
}
