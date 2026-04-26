function App() {
  const modules = [
    {
      title: "Mechanical Design",
      description:
        "Learn robot structure, joints, frames, load paths, materials, CAD modelling, and mechanical constraints.",
      progress: "Week 1",
      topics: ["CAD", "Structures", "Materials"],
    },
    {
      title: "Mechatronics",
      description:
        "Understand actuators, sensors, embedded systems, motor selection, power transmission, and system integration.",
      progress: "Week 1",
      topics: ["Motors", "Sensors", "Integration"],
    },
    {
      title: "Control Systems",
      description:
        "Study feedback control, PID, system modelling, stability, state-space thinking, and robot motion control.",
      progress: "Week 1",
      topics: ["PID", "Feedback", "Stability"],
    },
  ];

  return (
    <main className="min-h-screen bg-slate-100 px-6 py-10">
      <section className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-blue-600">
            Robotics Learning Dashboard
          </p>

          <h1 className="text-4xl font-bold text-slate-900">
            Build your robotics skill stack step by step
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            Track your learning progress across mechanical design,
            mechatronics, and control systems. This dashboard will later become
            your personal robotics learning and portfolio tool.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {modules.map((module) => (
            <article
              key={module.title}
              className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-slate-900">
                  {module.title}
                </h2>

                <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                  {module.progress}
                </span>
              </div>

              <p className="mb-5 text-sm leading-6 text-slate-600">
                {module.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {module.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              <button className="mt-6 w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
                Start Learning
              </button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;