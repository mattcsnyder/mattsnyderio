import React, { useEffect, useRef, useState } from "react";

const snippets = [
  {
    language: "JavaScript",
    file: "pipeline.js",
    color: "#facc15",
    code: "const active = events.filter(Boolean);\nconst result = active.map(transform);\nawait publish(result);",
  },
  {
    language: "TypeScript",
    file: "events.ts",
    color: "#60a5fa",
    code: "interface UserEvent {\n  id: string;\n  secure: boolean;\n}\nconst queue: UserEvent[] = [];",
  },
  {
    language: "Go",
    file: "worker.go",
    color: "#22d3ee",
    code: "func process(queue chan Job) {\n  for job := range queue {\n    go run(job)\n  }\n}",
  },
  {
    language: "Python",
    file: "model.py",
    color: "#fbbf24",
    code: "def predict(records):\n    clean = normalize(records)\n    return model.predict(clean)",
  },
  {
    language: "SQL",
    file: "metrics.sql",
    color: "#38bdf8",
    code: "SELECT user_id, COUNT(*) AS events\nFROM activity\nWHERE created_at >= NOW() - INTERVAL '1 day'\nGROUP BY user_id;",
  },
  {
    language: "Shell",
    file: "deploy.sh",
    color: "#4ade80",
    code: "$ docker build -t app:latest .\n$ terraform plan\n$ ./deploy --safe --region us-east-1",
  },
  {
    language: "Java",
    file: "Service.java",
    color: "#fb7185",
    code: "public Result execute(Input input) {\n  validate(input);\n  return repository.save(input);\n}",
  },
  {
    language: "C",
    file: "socket.c",
    color: "#cbd5e1",
    code: "int socket_fd = socket(AF_INET, SOCK_STREAM, 0);\nif (socket_fd < 0) {\n  return EXIT_FAILURE;\n}",
  },
];

const terminalLanes = ["top", "bottom"];
const initialSides = { top: "left", bottom: "right" };

const makeTerminal = (id, index = Math.floor(Math.random() * snippets.length), initial = false) => {
  const snippet = snippets[index % snippets.length];

  return {
    id,
    snippet,
    offset: 2 + Math.random() * 6,
    top: 8 + Math.random() * 15,
    width: 225 + Math.round(Math.random() * 115),
    initialTyped: initial ? Math.round(snippet.code.length * (0.18 + Math.random() * 0.25)) : 0,
    life: 4,
    initial,
  };
};

const GithubTerminalBackground = ({ paused: externallyPaused = false }) => {
  const [{ terminals }, setTerminalState] = useState({
    terminals: [],
    lastSideByLane: initialSides,
  });
  const [sectionVisible, setSectionVisible] = useState(true);
  const [pageVisible, setPageVisible] = useState(
    () => typeof document === "undefined" || document.visibilityState !== "hidden",
  );
  const containerRef = useRef(null);
  const nextId = useRef(0);
  const codeNodesRef = useRef(new Map());
  const typingProgressRef = useRef(new Map());
  const paused = externallyPaused || !sectionVisible || !pageVisible;

  useEffect(() => {
    setTerminalState({
      terminals: terminalLanes.map((lane, index) => ({
        ...makeTerminal(nextId.current += 1, index, true),
        lane,
        side: initialSides[lane],
      })),
      lastSideByLane: initialSides,
    });
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setSectionVisible(entry.isIntersecting),
      { threshold: 0.01 },
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleVisibilityChange = () => setPageVisible(document.visibilityState !== "hidden");
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  useEffect(() => {
    if (paused) return undefined;

    const typingTimer = window.setInterval(() => {
      terminals.forEach((terminal) => {
        const current = typingProgressRef.current.get(terminal.id) ?? terminal.initialTyped;
        if (current >= terminal.snippet.code.length) return;
        const next = Math.min(current + 1, terminal.snippet.code.length);
        typingProgressRef.current.set(terminal.id, next);
        const codeNode = codeNodesRef.current.get(terminal.id);
        if (codeNode) codeNode.textContent = terminal.snippet.code.slice(0, next);
      });
    }, 20);

    return () => window.clearInterval(typingTimer);
  }, [paused, terminals]);

  useEffect(() => {
    if (paused) return undefined;

    const spawnTimer = window.setInterval(() => {
      const terminal = makeTerminal(nextId.current += 1);
      setTerminalState((current) => {
        const lane = terminalLanes.find((candidate) => !current.terminals.some((item) => item.lane === candidate));
        if (!lane) return current;

        const side = current.lastSideByLane[lane] === "left" ? "right" : "left";
        return {
          terminals: [...current.terminals, { ...terminal, lane, side }],
          lastSideByLane: { ...current.lastSideByLane, [lane]: side },
        };
      });
    }, 750);

    return () => window.clearInterval(spawnTimer);
  }, [paused]);

  const removeTerminal = (id) => {
    codeNodesRef.current.delete(id);
    typingProgressRef.current.delete(id);
    setTerminalState((current) => ({
      ...current,
      terminals: current.terminals.filter((terminal) => terminal.id !== id),
    }));
  };

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
      data-terminals-paused={paused ? "true" : "false"}
    >
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_25%_20%,rgba(34,197,94,.08),transparent_34%),radial-gradient(circle_at_78%_72%,rgba(59,130,246,.1),transparent_38%)]" />

      {terminals.map((terminal) => (
        <div
          key={terminal.id}
          data-terminal-lane={terminal.lane}
          className={`absolute inset-x-0 z-10 h-1/3 overflow-hidden ${terminal.lane === "top" ? "top-0" : "bottom-0"}`}
        >
          <div
            className={`github-terminal z-10 max-w-[90%] ${terminal.initial ? "github-terminal--initial" : ""}`}
            style={{
              [terminal.side]: `${terminal.offset}%`,
              top: `${terminal.top}%`,
              width: terminal.width,
              "--terminal-life": `${terminal.life}s`,
              "--terminal-accent": terminal.snippet.color,
            }}
            onAnimationEnd={(event) => {
              if (event.target === event.currentTarget) removeTerminal(terminal.id);
            }}
          >
            <div className="github-terminal__bar">
              <span className="bg-rose-400" />
              <span className="bg-amber-300" />
              <span className="bg-emerald-400" />
              <strong>{terminal.snippet.file}</strong>
              <em>{terminal.snippet.language}</em>
            </div>
            <pre>
              <code
                ref={(node) => {
                  if (node) {
                    codeNodesRef.current.set(terminal.id, node);
                    if (!typingProgressRef.current.has(terminal.id)) {
                      typingProgressRef.current.set(terminal.id, terminal.initialTyped);
                    }
                  } else {
                    codeNodesRef.current.delete(terminal.id);
                  }
                }}
              >
                {terminal.snippet.code.slice(0, terminal.initialTyped)}
              </code>
              <span className="github-terminal__cursor" />
            </pre>
          </div>
        </div>
      ))}

      <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,rgba(5,8,22,.04)_0%,rgba(5,8,22,.16)_72%,rgba(5,8,22,.28)_100%)]" />
    </div>
  );
};

export default GithubTerminalBackground;
