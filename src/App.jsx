import { useState } from "react";

function App() {
  const modules = [
    {
      title: "Mechanical Design",
      description:
        "Learn robot structure, joints, frames, load paths, materials, CAD modelling, and mechanical constraints.",
      progress: "Week 1",
      topics: ["CAD", "Structures", "Materials"],
      tasks: [
        "Review basic robot joint types: revolute, prismatic, spherical, and fixed joints.",
        "Study how load paths travel through a robot arm structure.",
        "Create a simple CAD sketch of a two-link robotic arm.",
      ],
    },
    {
      title: "Mechatronics",
      description:
        "Understand actuators, sensors, embedded systems, motor selection, power transmission, and system integration.",
      progress: "Week 1",
      topics: ["Motors", "Sensors", "Integration"],
      tasks: [
        "Compare DC motors, servo motors, and stepper motors.",
        "Learn the role of encoders in robot joint position feedback.",
        "Sketch a basic mechatronic system block diagram.",
      ],
    },
    {
      title: "Control Systems",
      description:
        "Study feedback control, PID, system modelling, stability, state-space thinking, and robot motion control.",
      progress: "Week 1",
      topics: ["PID", "Feedback", "Stability"],
      tasks: [
        "Review the difference between open-loop and closed-loop control.",
        "Understand the meaning of proportional, integral, and derivative terms in PID.",
        "Draw a simple feedback control block diagram for a robot joint.",
      ],
    },
  ];

  const [selectedModule, setSelectedModule] = useState(modules[0]);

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
              className={`rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md ${
                selectedModule.title === module.title
                  ? "ring-2 ring-blue-500"
                  : ""
              }`}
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

              <button
                onClick={() => setSelectedModule(module)}
                className="mt-6 w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
              >
                Start Learning
              </button>
            </article>
          ))}
        </div>

        <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-5">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
              Current Module
            </p>

            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              {selectedModule.title} - Week 1 Tasks
            </h2>

            <p className="mt-2 text-slate-600">
              Complete these tasks to build your foundation in{" "}
              {selectedModule.title.toLowerCase()}.
            </p>
          </div>

          <ul className="space-y-3">
            {selectedModule.tasks.map((task) => (
              <li
                key={task}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700"
              >
                {task}
              </li>
            ))}
          </ul>
        </section>
      </section>
    </main>
  );
}

export default App;