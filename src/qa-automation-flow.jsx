import { useState, useCallback, useEffect } from "react";
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  Handle,
  Position,
  MarkerType,
} from "reactflow";
import "reactflow/dist/style.css";

// ─── Tool Details Data ────────────────────────────────────────────────────────
// const toolDetails = {
//   root: {
//     name: "QA Test Automation",
//     desc: "Select a tool to explore.",
//     category: "root",
//     tags: [],
//     when: [],
//     where: [],
//   },
//   // Categories
//   unit: {
//     name: "Unit Testing",
//     desc: "Test individual components in isolation.",
//     category: "category",
//     tags: ["cc"],
//     when: ["cc"],
//     where: ["cc"],
//   },
//   integration: {
//     name: "Integration Testing",
//     desc: "Test interactions between modules.",
//     category: "category",
//     tags: [],
//     when: [],
//     where: [],
//   },
//   e2e: {
//     name: "E2E / UI Testing",
//     desc: "Test full user flows in a browser.",
//     category: "category",
//     tags: [],
//     when: [],
//     where: [],
//   },
//   api: {
//     name: "API Testing",
//     desc: "Validate REST, GraphQL, SOAP APIs.",
//     category: "category",
//     tags: [],
//     when: [],
//     where: [],
//   },
//   performance: {
//     name: "Performance Testing",
//     desc: "Test speed, load, and scalability.",
//     category: "category",
//     tags: [],
//     when: [],
//     where: [],
//   },
//   mobile: {
//     name: "Mobile Testing",
//     desc: "Automate native & hybrid mobile apps.",
//     category: "category",
//     tags: [],
//     when: [],
//     where: [],
//   },
//   bdd: {
//     name: "BDD Frameworks",
//     desc: "Behavior-driven development tooling.",
//     category: "category",
//     tags: [],
//     when: [],
//     where: [],
//   },
//   ci: {
//     name: "CI/CD Integration",
//     desc: "Run tests in pipelines automatically.",
//     category: "category",
//     tags: [],
//     when: [],
//     where: [],
//   },
//   // Tools
//   junit: {
//     name: "JUnit",
//     desc: "The gold-standard unit testing framework for Java.",
//     category: "unit",
//     tags: ["Java", "Open Source"],
//     when: [
//       "Writing unit tests for Java classes",
//       "TDD cycles in Java",
//       "Sprint-level regression suites",
//     ],
//     where: ["Java backends", "Spring Boot projects", "Maven/Gradle builds"],
//   },
//   testng: {
//     name: "TestNG",
//     desc: "Feature-rich Java testing framework with annotations, parallel execution, and data-driven support.",
//     category: "unit",
//     tags: ["Java", "Open Source"],
//     when: [
//       "Data-driven testing",
//       "Parallel test execution",
//       "Complex test configuration needed",
//     ],
//     where: ["Java Selenium suites", "Enterprise Java apps", "CI pipelines"],
//   },
//   jest: {
//     name: "Jest",
//     desc: "Zero-config JavaScript testing with snapshot support and built-in mocking.",
//     category: "unit",
//     tags: ["JavaScript", "React"],
//     when: [
//       "Unit & integration tests for JS/TS",
//       "React component testing",
//       "Snapshot regression",
//     ],
//     where: [
//       "React / Next.js frontends",
//       "Node.js services",
//       "Full-stack JS apps",
//     ],
//   },
//   pytest: {
//     name: "Pytest",
//     desc: "Powerful Python testing framework with fixtures and plugins.",
//     category: "unit",
//     tags: ["Python", "Open Source"],
//     when: [
//       "Unit & integration tests in Python",
//       "API test scripts",
//       "Data pipeline validation",
//     ],
//     where: ["Python microservices", "ML/AI pipelines", "Django/Flask backends"],
//   },
//   nunit: {
//     name: "NUnit",
//     desc: ".NET testing framework similar to JUnit.",
//     category: "unit",
//     tags: [".NET", "C#"],
//     when: ["Unit testing C# classes", ".NET TDD", "CI on Azure DevOps"],
//     where: [".NET / ASP.NET Core apps", "Azure pipelines", "Xamarin mobile"],
//   },
//   xunit: {
//     name: "xUnit",
//     desc: "Modern, extensible .NET testing framework.",
//     category: "unit",
//     tags: [".NET", "C#"],
//     when: ["Modern .NET unit testing", "ASP.NET Core projects"],
//     where: [".NET 6+ apps", "GitHub Actions pipelines"],
//   },
//   spring: {
//     name: "Spring Test",
//     desc: "Integration testing for Spring Boot applications.",
//     category: "integration",
//     tags: ["Java", "Spring"],
//     when: [
//       "Testing Spring beans and context",
//       "DB integration tests",
//       "REST layer integration",
//     ],
//     where: ["Spring Boot microservices", "Enterprise Java backends"],
//   },
//   testcontainers: {
//     name: "Testcontainers",
//     desc: "Spin up real DB/service containers in tests.",
//     category: "integration",
//     tags: ["Java", "Docker"],
//     when: [
//       "Need real DB in tests",
//       "Kafka/Redis integration",
//       "Avoid flaky mocks",
//     ],
//     where: ["Microservices", "Java/Go/Python services", "Docker-enabled CI"],
//   },
//   selenium: {
//     name: "Selenium WebDriver",
//     desc: "Industry-standard browser automation library.",
//     category: "e2e",
//     tags: ["Multi-language", "Cross-browser"],
//     when: [
//       "Cross-browser regression testing",
//       "Legacy web app automation",
//       "Complex DOM interactions",
//     ],
//     where: [
//       "Web applications",
//       "Enterprise test suites",
//       "Java/Python/C# projects",
//     ],
//   },
//   playwright: {
//     name: "Playwright",
//     desc: "Modern E2E framework by Microsoft with auto-wait and full tracing.",
//     category: "e2e",
//     tags: ["JS/TS", "Python", "Java"],
//     when: [
//       "Modern web E2E tests",
//       "Multi-browser + mobile viewports",
//       "Network interception needed",
//     ],
//     where: ["React/Vue/Angular SPAs", "Next.js apps", "CI/CD pipelines"],
//   },
//   cypress: {
//     name: "Cypress",
//     desc: "Frontend-focused E2E testing with real-time reloading and time-travel debugging.",
//     category: "e2e",
//     tags: ["JavaScript", "TypeScript"],
//     when: [
//       "Frontend regression testing",
//       "Component testing",
//       "Visual debugging sessions",
//     ],
//     where: ["React/Vue frontends", "SaaS dashboards", "Agile sprint teams"],
//   },
//   puppeteer: {
//     name: "Puppeteer",
//     desc: "Google's headless Chrome automation library.",
//     category: "e2e",
//     tags: ["JavaScript", "Node.js"],
//     when: [
//       "Headless browser scraping",
//       "PDF/screenshot generation",
//       "Lightweight E2E scripts",
//     ],
//     where: ["Node.js projects", "Web scraping pipelines", "Chrome-only apps"],
//   },
//   postman: {
//     name: "Postman / Newman",
//     desc: "API platform with collection runner (Newman for CLI).",
//     category: "api",
//     tags: ["REST", "GraphQL", "No-code"],
//     when: [
//       "Manual + automated API testing",
//       "Contract validation",
//       "Team API collaboration",
//     ],
//     where: ["REST microservices", "Dev/QA teams", "CI via Newman"],
//   },
//   restassured: {
//     name: "Rest Assured",
//     desc: "DSL for testing REST services in Java.",
//     category: "api",
//     tags: ["Java", "REST"],
//     when: [
//       "Java API automation",
//       "Response schema validation",
//       "Auth flow testing",
//     ],
//     where: ["Java Spring Boot APIs", "Maven test suites", "CI pipelines"],
//   },
//   karate: {
//     name: "Karate DSL",
//     desc: "BDD-style API + UI testing in one framework.",
//     category: "api",
//     tags: ["Java", "No-code DSL"],
//     when: [
//       "API + UI tests in single suite",
//       "Non-developer friendly scripts",
//       "Parallel API testing",
//     ],
//     where: ["Java projects", "Enterprise teams", "Gherkin-fluent teams"],
//   },
//   jmeter: {
//     name: "Apache JMeter",
//     desc: "Open-source load and performance testing tool.",
//     category: "performance",
//     tags: ["Java", "GUI", "Open Source"],
//     when: [
//       "Load testing APIs and web apps",
//       "Stress/spike testing",
//       "DB performance testing",
//     ],
//     where: [
//       "Any HTTP service",
//       "Pre-production load testing",
//       "CI performance gates",
//     ],
//   },
//   k6: {
//     name: "k6",
//     desc: "Developer-friendly scriptable load testing tool.",
//     category: "performance",
//     tags: ["JavaScript", "Cloud"],
//     when: [
//       "Scripted load tests",
//       "Thresholds in CI/CD",
//       "Cloud-scale stress tests",
//     ],
//     where: ["Microservices", "GitHub Actions", "k6 Cloud"],
//   },
//   gatling: {
//     name: "Gatling",
//     desc: "High-performance load testing built on Scala/Akka.",
//     category: "performance",
//     tags: ["Scala", "Java"],
//     when: [
//       "High-concurrency scenarios",
//       "Real-time HTML reports",
//       "CI load gates",
//     ],
//     where: ["High-traffic APIs", "Java/Scala projects", "Maven builds"],
//   },
//   appium: {
//     name: "Appium",
//     desc: "Open-source standard for mobile automation (iOS & Android).",
//     category: "mobile",
//     tags: ["iOS", "Android", "Multi-language"],
//     when: [
//       "Native/hybrid app automation",
//       "Cross-platform mobile tests",
//       "Device farm runs",
//     ],
//     where: [
//       "iOS & Android apps",
//       "BrowserStack/Sauce Labs",
//       "React Native apps",
//     ],
//   },
//   espresso: {
//     name: "Espresso",
//     desc: "Google's native Android UI testing framework.",
//     category: "mobile",
//     tags: ["Android", "Java/Kotlin"],
//     when: [
//       "Fast Android UI tests",
//       "Native Android only",
//       "Tight Android SDK integration",
//     ],
//     where: ["Android Studio projects", "Firebase Test Lab", "Google Play CI"],
//   },
//   xcuitest: {
//     name: "XCUITest",
//     desc: "Apple's native UI testing framework for iOS.",
//     category: "mobile",
//     tags: ["iOS", "Swift/ObjC"],
//     when: [
//       "Native iOS UI automation",
//       "Xcode CI workflows",
//       "Swift app testing",
//     ],
//     where: ["Xcode projects", "iOS devices/simulators", "Fastlane pipelines"],
//   },
//   cucumber: {
//     name: "Cucumber",
//     desc: "BDD framework using Gherkin for living documentation.",
//     category: "bdd",
//     tags: ["Multi-language", "Gherkin"],
//     when: [
//       "Stakeholder-readable test specs",
//       "Acceptance testing",
//       "Living documentation",
//     ],
//     where: [
//       "Agile teams",
//       "Java/Ruby/JS projects",
//       "Feature-driven development",
//     ],
//   },
//   specflow: {
//     name: "SpecFlow",
//     desc: ".NET BDD framework using Gherkin.",
//     category: "bdd",
//     tags: [".NET", "Gherkin"],
//     when: [
//       "BDD in .NET projects",
//       "Business stakeholder collaboration",
//       "Azure DevOps integration",
//     ],
//     where: [".NET / C# applications", "Azure DevOps", "Scrum teams"],
//   },
//   behave: {
//     name: "Behave",
//     desc: "Python BDD testing framework.",
//     category: "bdd",
//     tags: ["Python", "Gherkin"],
//     when: ["BDD in Python projects", "Feature file driven tests"],
//     where: ["Django/Flask apps", "Python microservices"],
//   },
//   jenkins: {
//     name: "Jenkins",
//     desc: "Self-hosted CI/CD automation server.",
//     category: "ci",
//     tags: ["CI/CD", "Java", "Open Source"],
//     when: [
//       "On-premise CI pipelines",
//       "Complex multi-stage builds",
//       "Full pipeline customization",
//     ],
//     where: ["Enterprise environments", "Self-hosted infra", "Java-heavy orgs"],
//   },
//   githubactions: {
//     name: "GitHub Actions",
//     desc: "Native CI/CD built into GitHub repos.",
//     category: "ci",
//     tags: ["CI/CD", "YAML", "Cloud"],
//     when: [
//       "OSS or GitHub-hosted projects",
//       "Quick CI setup",
//       "Matrix testing across environments",
//     ],
//     where: ["GitHub repositories", "SaaS products", "Agile teams"],
//   },
//   gitlab: {
//     name: "GitLab CI",
//     desc: "Integrated CI/CD within GitLab.",
//     category: "ci",
//     tags: ["CI/CD", "YAML", "DevOps"],
//     when: [
//       "GitLab-hosted projects",
//       "Full DevSecOps pipeline",
//       "Self-hosted or cloud runners",
//     ],
//     where: ["GitLab repos", "Enterprise DevOps", "Security-focused pipelines"],
//   },
// };

// ─── Category Colors ──────────────────────────────────────────────────────────
const categoryColors = {
  root: { bg: "#0f172a", border: "#38bdf8", text: "#38bdf8" },
  category: { bg: "#1e293b", border: "#64748b", text: "#94a3b8" },
  unit: { bg: "#1a1040", border: "#a78bfa", text: "#c4b5fd" },
  integration: { bg: "#0f2836", border: "#38bdf8", text: "#7dd3fc" },
  e2e: { bg: "#0f2820", border: "#34d399", text: "#6ee7b7" },
  api: { bg: "#1f1208", border: "#fb923c", text: "#fdba74" },
  performance: { bg: "#1f0808", border: "#f87171", text: "#fca5a5" },
  mobile: { bg: "#0f1f2e", border: "#60a5fa", text: "#93c5fd" },
  bdd: { bg: "#1f1520", border: "#e879f9", text: "#f0abfc" },
  ci: { bg: "#141f0f", border: "#86efac", text: "#bbf7d0" },
};

// ─── Custom Node ──────────────────────────────────────────────────────────────
function ToolNode({ data }) {
  const c = categoryColors[data.category] || categoryColors.unit;
  const isRoot = data.category === "root";
  const isCat = data.category === "category";
  return (
    <div
      onClick={() => data.onSelect(data.id)}
      style={{
        background: c.bg,
        border: `1.5px solid ${data.selected ? "#fff" : c.border}`,
        borderRadius: isRoot ? "16px" : isCat ? "12px" : "10px",
        padding: isRoot ? "14px 22px" : isCat ? "10px 16px" : "8px 14px",
        cursor: "pointer",
        boxShadow: data.selected
          ? `0 0 0 2px #fff, 0 0 20px ${c.border}88`
          : `0 0 12px ${c.border}33`,
        transition: "all 0.2s",
        minWidth: isRoot ? 180 : isCat ? 140 : 120,
        textAlign: "center",
        userSelect: "none",
      }}
    >
      <Handle
        type="target"
        position={Position.Left}
        style={{ background: c.border, border: "none", width: 8, height: 8 }}
      />
      <div
        style={{
          fontSize: isRoot ? 15 : isCat ? 13 : 12,
          fontWeight: isRoot ? 700 : isCat ? 600 : 500,
          color: c.text,
          fontFamily: "'JetBrains Mono', monospace, sans-serif",
          letterSpacing: isRoot ? "0.05em" : "0.02em",
        }}
      >
        {isRoot && <span style={{ marginRight: 6 }}>⬡</span>}
        {data.label}
      </div>
      {!isRoot && !isCat && data.tags && (
        <div
          style={{
            marginTop: 4,
            display: "flex",
            flexWrap: "wrap",
            gap: 3,
            justifyContent: "center",
          }}
        >
          {data.tags.slice(0, 2).map((t) => (
            <span
              key={t}
              style={{
                fontSize: 9,
                background: `${c.border}22`,
                color: c.border,
                borderRadius: 4,
                padding: "1px 5px",
                border: `1px solid ${c.border}44`,
              }}
            >
              {t}
            </span>
          ))}
        </div>
      )}
      <Handle
        type="source"
        position={Position.Right}
        style={{ background: c.border, border: "none", width: 8, height: 8 }}
      />
    </div>
  );
}

const nodeTypes = { toolNode: ToolNode };

// ─── Layout Builder ───────────────────────────────────────────────────────────
function buildGraph(selectedId, onSelect) {
  const categories = [
    {
      id: "unit",
      label: "Unit Testing",
      tools: ["junit", "testng", "jest", "pytest", "nunit", "xunit"],
      x: 280,
      y: 0,
    },
    {
      id: "integration",
      label: "Integration Testing",
      tools: ["spring", "testcontainers"],
      x: 280,
      y: 240,
    },
    {
      id: "e2e",
      label: "E2E / UI Testing",
      tools: ["selenium", "playwright", "cypress", "puppeteer"],
      x: 280,
      y: 420,
    },
    {
      id: "api",
      label: "API Testing",
      tools: ["postman", "restassured", "karate"],
      x: 280,
      y: 620,
    },
    {
      id: "performance",
      label: "Performance Testing",
      tools: ["jmeter", "k6", "gatling"],
      x: 280,
      y: 800,
    },
    {
      id: "mobile",
      label: "Mobile Testing",
      tools: ["appium", "espresso", "xcuitest"],
      x: 280,
      y: 980,
    },
    {
      id: "bdd",
      label: "BDD Frameworks",
      tools: ["cucumber", "specflow", "behave"],
      x: 280,
      y: 1140,
    },
    {
      id: "ci",
      label: "CI/CD Integration",
      tools: ["jenkins", "githubactions", "gitlab"],
      x: 280,
      y: 1300,
    },
  ];

  const nodes = [];
  const edges = [];

  // Root node
  nodes.push({
    id: "root",
    type: "toolNode",
    position: { x: 0, y: 620 },
    data: {
      id: "root",
      label: "QA Automation",
      category: "root",
      tags: [],
      selected: selectedId === "root",
      onSelect,
    },
  });

  categories.forEach((cat) => {
    // Category node
    nodes.push({
      id: cat.id,
      type: "toolNode",
      position: { x: cat.x, y: cat.y + 40 },
      data: {
        id: cat.id,
        label: cat.label,
        category: "category",
        tags: [],
        selected: selectedId === cat.id,
        onSelect,
      },
    });
    edges.push({
      id: `root-${cat.id}`,
      source: "root",
      target: cat.id,
      type: "smoothstep",
      markerEnd: { type: MarkerType.ArrowClosed, color: "#475569" },
      style: { stroke: "#334155", strokeWidth: 1.5 },
      animated: false,
    });

    // Tool nodes
    // cat.tools.forEach((toolId, i) => {
    //   const info = toolDetails[toolId];
    //   const col = Math.floor(i / 3);
    //   const row = i % 3;
    //   nodes.push({
    //     id: toolId,
    //     type: "toolNode",
    //     position: { x: cat.x + 220 + col * 180, y: cat.y + row * 65 },
    //     data: {
    //       id: toolId,
    //       label: info.name,
    //       category: cat.id,
    //       tags: info.tags,
    //       selected: selectedId === toolId,
    //       onSelect,
    //     },
    //   });
    //   edges.push({
    //     id: `${cat.id}-${toolId}`,
    //     source: cat.id,
    //     target: toolId,
    //     type: "smoothstep",
    //     markerEnd: {
    //       type: MarkerType.ArrowClosed,
    //       color: categoryColors[cat.id].border + "88",
    //     },
    //     style: { stroke: categoryColors[cat.id].border + "66", strokeWidth: 1 },
    //   });
    // });
  });

  return { nodes, edges };
}

// ─── Detail Panel ─────────────────────────────────────────────────────────────
// function DetailPanel({ toolId, onClose }) {
//   const info = toolDetails[toolId];
//   if (!info || info.category === "root") return null;
//   const isCat = info.category === "category";
//   const c = categoryColors[isCat ? "category" : info.category];

//   return (
//     <div
//       style={{
//         position: "absolute",
//         right: 20,
//         top: 20,
//         zIndex: 10,
//         width: 320,
//         background: "#0d1117",
//         border: `1.5px solid ${c.border}`,
//         borderRadius: 16,
//         padding: "20px 22px",
//         boxShadow: `0 0 40px ${c.border}33`,
//         fontFamily: "'JetBrains Mono', monospace",
//         animation: "slideIn 0.2s ease",
//       }}
//     >
//       <button
//         onClick={onClose}
//         style={{
//           position: "absolute",
//           top: 12,
//           right: 14,
//           background: "none",
//           border: "none",
//           color: "#64748b",
//           cursor: "pointer",
//           fontSize: 18,
//           lineHeight: 1,
//         }}
//       >
//         ×
//       </button>
//       <div
//         style={{
//           fontSize: 11,
//           color: c.border,
//           textTransform: "uppercase",
//           letterSpacing: "0.1em",
//           marginBottom: 6,
//         }}
//       >
//         {isCat ? "Category" : info.category.toUpperCase()}
//       </div>
//       <div
//         style={{
//           fontSize: 18,
//           fontWeight: 700,
//           color: "#f1f5f9",
//           marginBottom: 8,
//         }}
//       >
//         {info.name}
//       </div>
//       <div
//         style={{
//           fontSize: 12,
//           color: "#94a3b8",
//           lineHeight: 1.6,
//           marginBottom: 14,
//         }}
//       >
//         {info.desc}
//       </div>

//       {info.tags?.length > 0 && (
//         <div
//           style={{
//             display: "flex",
//             flexWrap: "wrap",
//             gap: 6,
//             marginBottom: 14,
//           }}
//         >
//           {info.tags.map((t) => (
//             <span
//               key={t}
//               style={{
//                 fontSize: 10,
//                 background: `${c.border}18`,
//                 color: c.border,
//                 borderRadius: 6,
//                 padding: "3px 8px",
//                 border: `1px solid ${c.border}44`,
//               }}
//             >
//               {t}
//             </span>
//           ))}
//         </div>
//       )}

//       {info.when?.length > 0 && (
//         <>
//           <div
//             style={{
//               fontSize: 11,
//               color: "#475569",
//               textTransform: "uppercase",
//               letterSpacing: "0.08em",
//               marginBottom: 6,
//             }}
//           >
//             ⏱ When to Use
//           </div>
//           <ul style={{ margin: "0 0 14px 0", paddingLeft: 16 }}>
//             {info.when.map((w, i) => (
//               <li
//                 key={i}
//                 style={{
//                   fontSize: 12,
//                   color: "#cbd5e1",
//                   marginBottom: 4,
//                   lineHeight: 1.5,
//                 }}
//               >
//                 {w}
//               </li>
//             ))}
//           </ul>
//         </>
//       )}

//       {info.where?.length > 0 && (
//         <>
//           <div
//             style={{
//               fontSize: 11,
//               color: "#475569",
//               textTransform: "uppercase",
//               letterSpacing: "0.08em",
//               marginBottom: 6,
//             }}
//           >
//             📍 Where to Use
//           </div>
//           <ul style={{ margin: 0, paddingLeft: 16 }}>
//             {info.where.map((w, i) => (
//               <li
//                 key={i}
//                 style={{
//                   fontSize: 12,
//                   color: "#cbd5e1",
//                   marginBottom: 4,
//                   lineHeight: 1.5,
//                 }}
//               >
//                 {w}
//               </li>
//             ))}
//           </ul>
//         </>
//       )}
//     </div>
//   );
// }

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function QAFlowPlatform() {
  const [selectedId, setSelectedId] = useState(null);

  const handleSelect = useCallback((id) => {
    setSelectedId((prev) => (prev === id ? null : id));
  }, []);

  const { nodes: initialNodes, edges: initialEdges } = buildGraph(
    selectedId,
    handleSelect,
  );
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Rebuild nodes when selection changes
  useEffect(() => {
    const { nodes: n, edges: e } = buildGraph(selectedId, handleSelect);
    setNodes(n);
    setEdges(e);
  }, [selectedId, handleSelect, setNodes, setEdges]);

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        background: "#060d18",
        position: "relative",
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        @keyframes slideIn { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
        .react-flow__attribution { display: none; }
        .react-flow__controls button { background: #1e293b !important; border: 1px solid #334155 !important; color: #94a3b8 !important; }
        .react-flow__controls button:hover { background: #334155 !important; }
        .react-flow__minimap { background: #0d1117 !important; border: 1px solid #1e293b; border-radius: 8px; }
      `}</style>

      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 5,
          padding: "16px 24px",
          background: "linear-gradient(to bottom, #060d18, transparent)",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            fontSize: 20,
            fontWeight: 700,
            color: "#38bdf8",
            letterSpacing: "0.05em",
          }}
        >
          ⬡ QA Automation Universe
        </div>
        {/* <div style={{ fontSize: 11, color: "#475569", marginTop: 2 }}>
          Click any node to explore ·{" "}
          {
            Object.keys(toolDetails).filter(
              (k) => toolDetails[k].when?.length > 0,
            ).length
          }{" "}
          tools mapped
        </div> */}
      </div>

      {/* Legend */}
      <div
        style={{
          position: "absolute",
          bottom: 20,
          left: 20,
          zIndex: 5,
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          maxWidth: 360,
        }}
      >
        {Object.entries(categoryColors)
          .filter(([k]) => !["root", "category"].includes(k))
          .map(([k, c]) => (
            <div
              key={k}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                fontSize: 10,
                color: c.text,
                background: `${c.bg}cc`,
                border: `1px solid ${c.border}55`,
                borderRadius: 6,
                padding: "3px 8px",
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: c.border,
                  display: "inline-block",
                }}
              ></span>
              {k.charAt(0).toUpperCase() + k.slice(1)}
            </div>
          ))}
      </div>

      {/* Detail Panel */}
      {/* {selectedId && (
        <DetailPanel toolId={selectedId} onClose={() => setSelectedId(null)} />
      )} */}

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.1 }}
        minZoom={0.2}
        maxZoom={1.8}
        defaultEdgeOptions={{ type: "smoothstep" }}
      >
        <Controls position="bottom-right" />
        <MiniMap
          position="top-right"
          style={{ marginTop: 60 }}
          nodeColor={(n) => {
            const cat = n.data?.category;
            return categoryColors[cat]?.border || "#475569";
          }}
          maskColor="#060d18bb"
        />
        <Background color="#1e293b" gap={28} size={1} />
      </ReactFlow>
    </div>
  );
}
