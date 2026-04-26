import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity,
  ArrowRight,
  BadgeDollarSign,
  BarChart3,
  Boxes,
  ChevronDown,
  ChevronRight,
  CircleDollarSign,
  FileSpreadsheet,
  Play,
  Sparkles,
  TrendingUp,
  Upload,
  WalletCards,
} from "lucide-react";
import "./styles.css";

const months = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"];

const cashflow = [92, 106, 101, 128, 119, 146, 164];

const metrics = [
  {
    label: "Net Cash",
    value: "$128.4K",
    detail: "+18.2% this month",
    icon: WalletCards,
    tone: "lime",
  },
  {
    label: "Gross Margin",
    value: "41.6%",
    detail: "+4.7 pts from last month",
    icon: TrendingUp,
    tone: "cyan",
  },
  {
    label: "Runway",
    value: "5.2 mo",
    detail: "based on current burn",
    icon: Activity,
    tone: "amber",
  },
];

const categories = [
  { name: "Inventory", value: 44, color: "var(--lime)" },
  { name: "Ads", value: 25, color: "var(--cyan)" },
  { name: "Shipping", value: 18, color: "var(--coral)" },
  { name: "Tools", value: 13, color: "var(--paper)" },
];

const insightRows = [
  ["Revenue", "$312.7K", "+12.4%", "positive"],
  ["COGS", "$182.5K", "-3.1%", "neutral"],
  ["Ad Spend", "$46.2K", "+8.8%", "warning"],
  ["Net Profit", "$38.6K", "+16.5%", "positive"],
];

const breadcrumbItems = [
  ["Dashboard", "#dashboard"],
  ["Upload", "#upload"],
  ["Insights", "#insights"],
];

function App() {
  const [activeMetric, setActiveMetric] = useState("Cash");
  const [fileName, setFileName] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function handleRun() {
    setIsRunning(true);
    window.setTimeout(() => setIsRunning(false), 1500);
  }

  return (
    <div className="app">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="LedgerLens home">
          <span className="brandMark">
            <BadgeDollarSign size={19} strokeWidth={2.4} />
          </span>
          <span>LedgerLens</span>
        </a>

        <nav className="navLinks" aria-label="Primary navigation">
          <a href="#dashboard">Dashboard</a>
          <a href="#upload">Upload</a>
          <a href="#insights">Insights</a>
          <a href="#api">FastAPI</a>
        </nav>

        <button
          className={`menuButton ${isMenuOpen ? "open" : ""}`}
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsMenuOpen((current) => !current)}
          title="Menu"
        >
          <span className="menuLines" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        <nav className={`mobileMenu ${isMenuOpen ? "open" : ""}`} id="mobile-menu" aria-label="Mobile navigation">
          <a href="#dashboard" onClick={() => setIsMenuOpen(false)}>Dashboard</a>
          <a href="#upload" onClick={() => setIsMenuOpen(false)}>Upload</a>
          <a href="#insights" onClick={() => setIsMenuOpen(false)}>Insights</a>
          <a href="#api" onClick={() => setIsMenuOpen(false)}>FastAPI</a>
        </nav>
      </header>

      <main id="top">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="#top">LedgerLens</a>
          {breadcrumbItems.map(([label, href]) => (
            <React.Fragment key={label}>
              <ChevronRight size={14} />
              <a href={href}>{label}</a>
            </React.Fragment>
          ))}
        </nav>

        <section className="heroSection">
          <div className="heroCopy">
            <div className="pill">
              <Sparkles size={15} />
              <span>Ecommerce finance analyzer</span>
            </div>
            <h1>Turn messy store exports into cash decisions.</h1>
            <p>
              A modern finance cockpit for tracking revenue, margin, burn, runway, ad spend,
              inventory pressure, and profit leaks from ecommerce spreadsheets.
            </p>
            <div className="heroActions">
              <a className="primaryButton" href="#upload">
                Start analysis
                <ArrowRight size={18} />
              </a>
              <button className="ghostButton" type="button">
                <Play size={17} />
                Demo data
              </button>
            </div>
          </div>

          <section className="glassConsole" id="dashboard" aria-label="Dashboard preview">
            <div className="consoleTop">
              <div>
                <span className="consoleLabel">March close</span>
                <h2>Cash health</h2>
              </div>
              <div className="segmented">
                {["Cash", "Margin", "Stock"].map((item) => (
                  <button
                    className={activeMetric === item ? "active" : ""}
                    key={item}
                    onClick={() => setActiveMetric(item)}
                    type="button"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="metricRail">
              {metrics.map((metric) => {
                const Icon = metric.icon;
                return (
                  <article className={`metricCard ${metric.tone}`} key={metric.label}>
                    <Icon size={19} />
                    <span>{metric.label}</span>
                    <strong>{metric.value}</strong>
                    <small>{metric.detail}</small>
                  </article>
                );
              })}
            </div>

            <div className="chartSurface" aria-label="Cashflow chart">
              <div className="chartHeader">
                <div>
                  <span>Cashflow trend</span>
                  <strong>$164K ending balance</strong>
                </div>
                <span className="chartGlyph" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              </div>
              <div className="cssChart" role="img" aria-label="Cashflow from April to October">
                <CashflowCanvas values={cashflow} />
                <div className="chartMonths" aria-hidden="true">
                  {months.map((month) => (
                    <span key={month}>{month}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </section>

        <section className="workflow" id="upload">
          <div className="uploadPanel">
            <div className="sectionTitle">
              <span>Import</span>
              <h2>Upload once. See the business clearly.</h2>
            </div>
            <label className="uploadDrop">
              <input
                accept=".csv,.xlsx,.xls"
                onChange={(event) => setFileName(event.target.files?.[0]?.name || "")}
                type="file"
              />
              <span className="uploadIcon">
                <Upload size={22} />
              </span>
              <strong>{fileName || "Choose ecommerce finance sheet"}</strong>
              <small>Orders, ad spend, payouts, inventory, shipping, tools</small>
            </label>
            <div className="inlineControls">
              <label>
                <span>Cash balance</span>
                <input defaultValue="128400" type="number" />
              </label>
              <label>
                <span>Range</span>
                <button type="button">
                  Last 90 days
                  <ChevronDown size={15} />
                </button>
              </label>
            </div>
            <button className="runButton" disabled={isRunning} onClick={handleRun} type="button">
              {isRunning ? "Analyzing..." : "Run analysis"}
              <ArrowRight size={17} />
            </button>
          </div>

          <div className="dataPanel" id="insights">
            <div className="panelHeader">
              <div>
                <span>Live store snapshot</span>
                <h2>Operating signals</h2>
              </div>
              <BarChart3 size={24} />
            </div>

            <div className="dataRows">
              {insightRows.map(([label, value, change, status]) => (
                <div className="dataRow" key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                  <em className={status}>{change}</em>
                </div>
              ))}
            </div>

            <div className="expenseMix">
              <div className="mixHeader">
                <span>Expense mix</span>
                <CircleDollarSign size={18} />
              </div>
              {categories.map((category) => (
                <div className="barRow" key={category.name}>
                  <div>
                    <span>{category.name}</span>
                    <strong>{category.value}%</strong>
                  </div>
                  <span className="barTrack">
                    <span
                      className="barFill"
                      style={{ "--value": `${category.value}%`, "--bar": category.color }}
                    />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="apiBand" id="api">
          <div>
            <span>Backend path</span>
            <h2>Connect these surfaces to FastAPI when the model is ready.</h2>
          </div>
          <div className="endpointGrid">
            <code>POST /upload</code>
            <code>GET /metrics</code>
            <code>GET /cashflow</code>
            <code>GET /insights</code>
          </div>
          <div className="apiHint">
            <FileSpreadsheet size={18} />
            <span>Start with spreadsheet parsing, then return normalized JSON for React.</span>
          </div>
        </section>

        <section className="closingStrip">
          <Boxes size={24} />
          <p>Designed for ecommerce founders, finance operators, and teams that make decisions from exports before they have a full data warehouse.</p>
        </section>
      </main>
    </div>
  );
}

function CashflowCanvas({ values }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    function draw() {
      const parent = canvas.parentElement;
      const rect = parent.getBoundingClientRect();
      const width = Math.max(320, rect.width);
      const height = Math.max(190, rect.height - 28);
      const ratio = window.devicePixelRatio || 1;
      const styles = getComputedStyle(document.documentElement);
      const lime = styles.getPropertyValue("--lime").trim();
      const paper = styles.getPropertyValue("--paper").trim();
      const muted = styles.getPropertyValue("--muted").trim();

      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext("2d");
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const padX = 18;
      const padTop = 18;
      const padBottom = 26;
      const plotW = width - padX * 2;
      const plotH = height - padTop - padBottom;
      const max = Math.max(...values) + 8;
      const min = Math.min(...values) - 8;

      const points = values.map((value, index) => ({
        x: padX + (plotW / (values.length - 1)) * index,
        y: padTop + (1 - (value - min) / (max - min)) * plotH,
        value,
      }));

      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(244, 246, 237, 0.075)";
      for (let index = 0; index < 4; index += 1) {
        const y = padTop + (plotH / 3) * index;
        ctx.beginPath();
        ctx.moveTo(padX, y);
        ctx.lineTo(width - padX, y);
        ctx.stroke();
      }

      const curve = new Path2D();
      curve.moveTo(points[0].x, points[0].y);
      for (let index = 0; index < points.length - 1; index += 1) {
        const current = points[index];
        const next = points[index + 1];
        const previous = points[index - 1] || current;
        const after = points[index + 2] || next;
        const tension = 0.18;
        const cp1x = current.x + (next.x - previous.x) * tension;
        const cp1y = current.y + (next.y - previous.y) * tension;
        const cp2x = next.x - (after.x - current.x) * tension;
        const cp2y = next.y - (after.y - current.y) * tension;
        curve.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, next.x, next.y);
      }

      const area = new Path2D(curve);
      area.lineTo(points.at(-1).x, height - padBottom);
      area.lineTo(points[0].x, height - padBottom);
      area.closePath();

      const fill = ctx.createLinearGradient(0, padTop, 0, height - padBottom);
      fill.addColorStop(0, "rgba(223, 255, 98, 0.34)");
      fill.addColorStop(0.62, "rgba(223, 255, 98, 0.11)");
      fill.addColorStop(1, "rgba(223, 255, 98, 0)");
      ctx.fillStyle = fill;
      ctx.fill(area);

      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "rgba(223, 255, 98, 0.12)";
      ctx.stroke(curve);

      ctx.lineWidth = 3;
      ctx.strokeStyle = lime;
      ctx.stroke(curve);

      points.forEach((point, index) => {
        ctx.beginPath();
        ctx.arc(point.x, point.y, 4.8, 0, Math.PI * 2);
        ctx.fillStyle = lime;
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#10120d";
        ctx.stroke();

        if (index === points.length - 1) {
          ctx.fillStyle = paper;
          ctx.font = "700 12px Geist, sans-serif";
          ctx.textAlign = "right";
          ctx.fillText(`$${point.value}K`, point.x, Math.max(14, point.y - 12));
        }
      });

      ctx.fillStyle = muted;
      ctx.font = "600 11px Geist, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText("$90K", padX, height - padBottom - 3);
      ctx.fillText("$170K", padX, padTop + 11);
    }

    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(canvas.parentElement);
    window.addEventListener("resize", draw);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", draw);
    };
  }, [values]);

  return <canvas className="cashCanvas" ref={canvasRef} />;
}

createRoot(document.getElementById("root")).render(<App />);
