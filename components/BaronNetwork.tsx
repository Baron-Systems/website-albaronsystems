"use client";

import React, { useEffect, useRef, useState } from "react";

interface NodeData {
  key: string;
  labelEn: string;
  labelAr: string;
  angle: number;
}

const nodes: NodeData[] = [
  { key: "manage", labelEn: "Manage", labelAr: "إدارة", angle: 30 },
  { key: "build", labelEn: "Build", labelAr: "بناء", angle: 90 },
  { key: "connect", labelEn: "Connect", labelAr: "ربط", angle: 150 },
  { key: "equip", labelEn: "Equip", labelAr: "تجهيز", angle: 210 },
  { key: "operate", labelEn: "Operate", labelAr: "تشغيل", angle: 270 },
  { key: "grow", labelEn: "Grow", labelAr: "نمو", angle: 330 },
];

interface OrbitParticle {
  id: number;
  orbitIndex: number;
  angle: number;
  speed: number;
  size: number;
  color: string;
}

function initOrbitParticles(): OrbitParticle[] {
  return Array.from({ length: 10 }).map((_, i) => ({
    id: i,
    orbitIndex: i % 3,
    angle: Math.random() * 360,
    speed: 0.08 + Math.random() * 0.15,
    size: 1.5 + Math.random() * 2,
    color: i % 2 === 0 ? "#012350" : "#b38942",
  }));
}

export default function BaronNetwork() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [dims, setDims] = useState({ w: 700, h: 700 });
  const [hovered, setHovered] = useState<string | null>(null);
  const [particles, setParticles] = useState<OrbitParticle[]>([]);
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const handleResize = () => {
      if (svgRef.current) {
        const rect = svgRef.current.getBoundingClientRect();
        const size = Math.min(rect.width, rect.height, 900);
        setDims({ w: size, h: size });
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const animate = () => {
      setParticles((prev) =>
        (prev.length === 0 ? initOrbitParticles() : prev).map((p) => ({
          ...p,
          angle: (p.angle + p.speed) % 360,
        }))
      );
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const cx = dims.w / 2;
  const cy = dims.h / 2;
  const minDim = Math.min(dims.w, dims.h);
  const radius = minDim * 0.42;
  const nodeR = minDim * 0.065;
  const centerImgSize = minDim * 0.22;

  const nodePositions = nodes.map((n) => ({
    ...n,
    x: cx + radius * Math.cos((n.angle * Math.PI) / 180),
    y: cy + radius * Math.sin((n.angle * Math.PI) / 180),
  }));

  const orbitRadii = [radius * 0.55, radius * 0.78, radius * 0.94];

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${dims.w} ${dims.h}`}
      className="w-full h-full"
      style={{ maxHeight: "78vh" }}
      aria-label="Baron Network Visualization"
    >
      <defs>
        <radialGradient id="bgGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f7f6f3" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#f7f6f3" stopOpacity="0" />
        </radialGradient>
        <filter id="nodeShadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="3" stdDeviation="6" floodColor="#012350" floodOpacity="0.08" />
        </filter>
        <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Soft background glow */}
      <circle cx={cx} cy={cy} r={radius * 0.95} fill="url(#bgGrad)" />

      {/* Orbit rings */}
      {orbitRadii.map((r, i) => (
        <circle
          key={`orbit-${i}`}
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={i % 2 === 0 ? "#012350" : "#b38942"}
          strokeWidth={0.6}
          opacity={0.1}
          strokeDasharray={i === 1 ? "5 8" : undefined}
        />
      ))}

      {/* Orbit particles */}
      {particles.map((p) => {
        const pr = orbitRadii[p.orbitIndex];
        const px = cx + pr * Math.cos((p.angle * Math.PI) / 180);
        const py = cy + pr * Math.sin((p.angle * Math.PI) / 180);
        return (
          <circle
            key={`op-${p.id}`}
            cx={px}
            cy={py}
            r={p.size}
            fill={p.color}
            opacity={0.45}
          />
        );
      })}

      {/* Connection lines to center */}
      {nodePositions.map((n) => {
        const isDimmed = hovered && hovered !== n.key;
        const isActive = hovered === n.key;
        return (
          <line
            key={`c-${n.key}`}
            x1={n.x}
            y1={n.y}
            x2={cx}
            y2={cy}
            stroke={isActive ? "#b38942" : isDimmed ? "#e5e5e5" : "#b38942"}
            strokeWidth={isActive ? 2 : 1}
            opacity={isActive ? 0.6 : isDimmed ? 0.1 : 0.25}
            style={{ transition: "all 0.4s ease" }}
          />
        );
      })}

      {/* Adjacent node connections (solid) */}
      {nodePositions.map((n, i) => {
        const next = nodePositions[(i + 1) % nodePositions.length];
        const isDimmed = hovered && hovered !== n.key && hovered !== next.key;
        const isActive = hovered === n.key || hovered === next.key;
        return (
          <line
            key={`a-${n.key}`}
            x1={n.x}
            y1={n.y}
            x2={next.x}
            y2={next.y}
            stroke={isActive ? "#012350" : isDimmed ? "#e5e5e5" : "#012350"}
            strokeWidth={0.8}
            opacity={isActive ? 0.35 : isDimmed ? 0.08 : 0.18}
            style={{ transition: "all 0.4s ease" }}
          />
        );
      })}

      {/* Sparse dashed decorative lines */}
      {nodePositions.map((n1, i) =>
        nodePositions.map((n2, j) => {
          if (j <= i + 2) return null;
          const isDimmed = hovered && hovered !== n1.key && hovered !== n2.key;
          return (
            <line
              key={`d-${n1.key}-${n2.key}`}
              x1={n1.x}
              y1={n1.y}
              x2={n2.x}
              y2={n2.y}
              stroke="#012350"
              strokeWidth={0.5}
              opacity={isDimmed ? 0.03 : 0.08}
              strokeDasharray="2 8"
              style={{ transition: "all 0.4s ease" }}
            />
          );
        })
      )}

      {/* Center Node */}
      <g>
        {/* Outer gold ring */}
        <circle
          cx={cx}
          cy={cy}
          r={centerImgSize / 2 + 10}
          fill="none"
          stroke="#b38942"
          strokeWidth={1.5}
          opacity={0.5}
          className="animate-pulse-ring"
        />
        {/* Inner navy ring */}
        <circle
          cx={cx}
          cy={cy}
          r={centerImgSize / 2 + 4}
          fill="none"
          stroke="#012350"
          strokeWidth={1}
          opacity={0.25}
        />
        {/* Premium white/light circle background */}
        <circle
          cx={cx}
          cy={cy}
          r={centerImgSize / 2}
          fill="#ffffff"
          opacity={0.98}
          filter="url(#nodeShadow)"
        />
        {/* Al Baron core mark image */}
        <image
          href="/albaron-core-mark.png"
          x={cx - centerImgSize / 2}
          y={cy - centerImgSize / 2}
          width={centerImgSize}
          height={centerImgSize}
          preserveAspectRatio="xMidYMid meet"
        />
      </g>

      {/* Outer Nodes */}
      {nodePositions.map((n) => {
        const isHovered = hovered === n.key;
        const isDimmed = hovered && !isHovered;
        const iconColor = isHovered ? "#012350" : isDimmed ? "#d4d4d4" : "#b38942";

        return (
          <g
            key={n.key}
            onMouseEnter={() => setHovered(n.key)}
            onMouseLeave={() => setHovered(null)}
            style={{
              cursor: "pointer",
              transform: isHovered ? "translateY(-4px)" : "translateY(0)",
              transition: "transform 0.35s ease",
              transformOrigin: `${n.x}px ${n.y}px`,
            }}
          >
            {/* Subtle glow ring on hover */}
            {isHovered && (
              <circle
                cx={n.x}
                cy={n.y}
                r={nodeR * 1.25}
                fill="none"
                stroke="#b38942"
                strokeWidth={1}
                opacity={0.15}
                filter="url(#softGlow)"
              />
            )}

            {/* Main node circle */}
            <circle
              cx={n.x}
              cy={n.y}
              r={isHovered ? nodeR * 1.08 : nodeR}
              fill={isHovered ? "#ffffff" : isDimmed ? "#fafafa" : "#f7f6f3"}
              stroke={isHovered ? "#b38942" : isDimmed ? "#e5e5e5" : "#012350"}
              strokeWidth={isHovered ? 2 : 1}
              opacity={isDimmed ? 0.5 : 1}
              filter="url(#nodeShadow)"
              style={{ transition: "all 0.35s ease" }}
            />

            {/* Icon */}
            <g transform={`translate(${n.x - 10}, ${n.y - nodeR * 0.55})`}>
              <NodeIcon type={n.key} color={iconColor} />
            </g>

            {/* English label */}
            <text
              x={n.x}
              y={n.y + nodeR * 0.25}
              textAnchor="middle"
              dominantBaseline="central"
              fill={isHovered ? "#012350" : isDimmed ? "#a3a3a3" : "#012350"}
              fontSize={Math.max(10, minDim * 0.018)}
              fontWeight={700}
              letterSpacing={1}
              style={{ transition: "all 0.35s ease" }}
            >
              {n.labelEn}
            </text>

            {/* Arabic label */}
            <text
              x={n.x}
              y={n.y + nodeR * 0.72}
              textAnchor="middle"
              dominantBaseline="central"
              fill={isHovered ? "#b38942" : isDimmed ? "#d4d4d4" : "#737373"}
              fontSize={Math.max(8, minDim * 0.014)}
              fontWeight={500}
              style={{ transition: "all 0.35s ease" }}
            >
              {n.labelAr}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* Inline SVG icons for each node concept */
function NodeIcon({ type, color }: { type: string; color: string }) {
  const s = { width: 20, height: 20 };
  const stroke = { stroke: color, strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };

  switch (type) {
    case "manage":
      return (
        <svg viewBox="0 0 24 24" {...s}>
          <circle cx="12" cy="12" r="3" {...stroke} />
          <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83" {...stroke} />
        </svg>
      );
    case "build":
      return (
        <svg viewBox="0 0 24 24" {...s}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" {...stroke} />
        </svg>
      );
    case "connect":
      return (
        <svg viewBox="0 0 24 24" {...s}>
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" {...stroke} />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" {...stroke} />
        </svg>
      );
    case "equip":
      return (
        <svg viewBox="0 0 24 24" {...s}>
          <rect x="2" y="4" width="20" height="14" rx="2" {...stroke} />
          <line x1="8" y1="22" x2="16" y2="22" {...stroke} />
          <line x1="12" y1="18" x2="12" y2="22" {...stroke} />
        </svg>
      );
    case "operate":
      return (
        <svg viewBox="0 0 24 24" {...s}>
          <polygon points="5 3 19 12 5 21 5 3" {...stroke} />
        </svg>
      );
    case "grow":
      return (
        <svg viewBox="0 0 24 24" {...s}>
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" {...stroke} />
          <polyline points="17 6 23 6 23 12" {...stroke} />
        </svg>
      );
    default:
      return null;
  }
}
