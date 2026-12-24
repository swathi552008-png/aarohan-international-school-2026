
const programmes = [
  {
    number: "01",
    title: "Primary School",
    subtitle: "BUILDING STRONG FOUNDATIONS",
    text: "A joyful learning environment where young learners develop basic knowledge, communication skills, creativity and confidence.",
    icon: "✦",
  },
  {
    number: "02",
    title: "Middle School",
    subtitle: "EXPLORING NEW POSSIBILITIES",
    text: "Students develop independent thinking, problem-solving abilities and a deeper understanding of different subjects.",
    icon: "✧",
  },
  {
    number: "03",
    title: "Secondary School",
    subtitle: "DEVELOPING KNOWLEDGE",
    text: "A focused academic environment that encourages critical thinking, subject knowledge and personal responsibility.",
    icon: "★",
  },
  {
    number: "04",
    title: "Senior Secondary",
    subtitle: "PREPARING FOR THE FUTURE",
    text: "Students are encouraged to explore their interests, strengthen their abilities and prepare for higher education and future careers.",
    icon: "◇",
  },
];

const learningMethods = [
  {
    title: "Interactive Learning",
    text: "Encouraging students to participate, communicate and learn through discussions.",
  },
  {
    title: "Practical Learning",
    text: "Connecting classroom knowledge with experiments, projects and real-world activities.",
  },
  {
    title: "Collaborative Learning",
    text: "Developing teamwork, communication and shared problem-solving skills.",
  },
];

const activities = [
  "Science and Innovation",
  "Arts and Creativity",
  "Sports and Fitness",
  "Technology and Digital Learning",
];

export default function AcademicsPage() {
  return (
    <main className="bg-white">

      {/* HERO SECTION */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="container-page">

          <p className="text-sm font-bold tracking-[.3em] text-gold">
            EXPLORE ACADEMICS
          </p>

          <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight text-navy sm:text-6xl">
            Learning Today.
            <span className="block text-gold">
              Leading Tomorrow.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl leading-8 text-slate-600">
            At Aarohan International School, learning goes beyond
            textbooks. We encourage curiosity, creativity and
            independent thinking to prepare students for a
            brighter future.
          </p>

        </div>
      </section>


      {/* ACADEMIC PHILOSOPHY */}
      <section className="section-space bg-white">
        <div className="container-page">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>
              <p className="text-sm font-black tracking-[.25em] text-gold">
                OUR APPROACH
              </p>

              <h2 className="mt-5 text-4xl font-black leading-tight text-navy sm:text-5xl">
                Education That Inspires Growth
              </h2>

              <p className="mt-6 leading-8 text-slate-600">
                We believe every student learns differently.
                Our academic approach focuses on creating
                meaningful learning experiences that encourage
                students to ask questions, explore ideas and
                develop their abilities.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                Through academic learning and practical
                experiences, students develop the knowledge,
                confidence and skills needed for the future.
              </p>
            </div>

            
<div>
  <img
    src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1100&q=85"
    alt="Teacher and students participating in interactive learning"
    loading="lazy"
    className="h-[320px] w-full rounded-3xl object-cover shadow-soft sm:h-[420px]"
  />
</div>


          </div>
        </div>
      </section>


      {/* ACADEMIC PROGRAMMES */}
      <section className="section-space bg-[#faf8f2]">
        <div className="container-page">

          <div className="text-center">
            <p className="text-sm font-black tracking-[.25em] text-gold">
              LEARNING JOURNEY
            </p>

            <h2 className="mt-4 text-4xl font-black text-navy sm:text-5xl">
              Academic Programmes
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-600">
              A structured learning journey designed to support
              students at every stage of their development.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">

            {programmes.map((programme) => (
              <div
                key={programme.number}
                className="rounded-3xl border border-slate-100 bg-white p-8 shadow-soft transition duration-300 hover:-translate-y-2 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-black text-gold">
                    {programme.number}
                  </span>

                  <span className="text-3xl text-gold">
                    {programme.icon}
                  </span>
                </div>

                <p className="mt-7 text-xs font-black tracking-[.2em] text-gold">
                  {programme.subtitle}
                </p>

                <h3 className="mt-3 text-2xl font-black text-navy">
                  {programme.title}
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                  {programme.text}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>


      {/* TEACHING AND LEARNING */}
      <section className="section-space bg-white">
        <div className="container-page">

          <div className="mb-12 text-center">
            <p className="text-sm font-black tracking-[.25em] text-gold">
              HOW WE LEARN
            </p>

            <h2 className="mt-4 text-4xl font-black text-navy sm:text-5xl">
              Teaching & Learning
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-600">
              Learning becomes meaningful when students
              actively participate and explore.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">

            {learningMethods.map((method, index) => (
              <div
                key={method.title}
                className="rounded-2xl bg-[#faf8f2] p-8"
              >
                <span className="text-3xl font-black text-gold">
                  0{index + 1}
                </span>

                <h3 className="mt-5 text-xl font-black text-navy">
                  {method.title}
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                  {method.text}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>


      {/* BEYOND CLASSROOMS */}
      <section className="section-space bg-[#faf8f2]">
        <div className="container-page">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1100&q=85"
                alt="Students exploring technology and innovation"
                loading="lazy"
                className="h-[320px] w-full rounded-3xl object-cover shadow-soft sm:h-[420px]"
              />
            </div>

            <div>
              <p className="text-sm font-black tracking-[.25em] text-gold">
                LEARNING BEYOND BOOKS
              </p>

              <h2 className="mt-5 text-4xl font-black leading-tight text-navy sm:text-5xl">
                Beyond Classrooms
              </h2>

              <p className="mt-6 leading-8 text-slate-600">
                Education is not limited to classroom lessons.
                We encourage students to discover their talents
                and develop new interests through creative and
                practical activities.
              </p>

              <div className="mt-7 space-y-4">
                {activities.map((activity) => (
                  <div key={activity} className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy text-sm font-bold text-gold">
                      ✓
                    </span>

                    <p className="font-semibold text-slate-700">
                      {activity}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ASSESSMENT AND PROGRESS */}
      <section className="section-space bg-white">
        <div className="container-page">

          <div className="mx-auto max-w-3xl text-center">

            <p className="text-sm font-black tracking-[.25em] text-gold">
              STUDENT DEVELOPMENT
            </p>

            <h2 className="mt-4 text-4xl font-black text-navy sm:text-5xl">
              Assessment & Progress
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Regular assessments and constructive feedback
              help students understand their learning progress.
              We focus on identifying strengths, improving
              skills and encouraging continuous development.
            </p>

          </div>

        </div>
      </section>


      {/* FINAL MESSAGE */}
      <section className="bg-navy py-20 text-center text-white">
        <div className="container-page">

          <p className="text-sm font-bold tracking-[.3em] text-amber-300">
            THE FUTURE STARTS HERE
          </p>

          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-black leading-tight sm:text-5xl">
            Building Knowledge.
            <span className="block text-gold">
              Shaping Futures.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-blue-100">
            Every lesson is an opportunity to discover,
            every challenge is an opportunity to grow.
          </p>

        </div>
      </section>

    </main>
  );
}
