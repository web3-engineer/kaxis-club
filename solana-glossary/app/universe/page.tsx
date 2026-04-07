"use client";

import { useRef, useMemo, useState, useCallback, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Text, Float } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";
import { ArrowLeft, Info } from "lucide-react";
import Link from "next/link";

import Navbar from "@/src/components/layout/Navbar";
import SearchOverlay from "@/src/components/layout/SearchOverlay";
import { useGlossaryStore } from "@/src/store";
import { t } from "@/src/i18n";
import { allTerms, CATEGORY_COLORS } from "@/src/lib/glossary";
import { computeGraphData, getCategoryColor } from "@/src/lib/graph";
import type { GraphNode, GraphEdge, Category } from "@/src/types";

// ─── Term Node Component ─────────────────────────────────
function TermNode({
  node,
  isHovered,
  isFocused,
  onHover,
  onClick,
}: {
  node: GraphNode;
  isHovered: boolean;
  isFocused: boolean;
  onHover: (id: string | null) => void;
  onClick: (id: string) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const color = getCategoryColor(node.category);
  const scale = isHovered ? 1.5 : isFocused ? 1.3 : 1;

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.scale.lerp(
        new THREE.Vector3(scale, scale, scale),
        delta * 5
      );
    }
  });

  return (
    <group position={[node.x, node.y, node.z]}>
      <mesh
        ref={meshRef}
        onPointerEnter={(e) => {
          e.stopPropagation();
          onHover(node.id);
          document.body.style.cursor = "pointer";
        }}
        onPointerLeave={() => {
          onHover(null);
          document.body.style.cursor = "default";
        }}
        onClick={(e) => {
          e.stopPropagation();
          onClick(node.id);
        }}
      >
        <sphereGeometry args={[node.size, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isHovered || isFocused ? 0.8 : 0.3}
          transparent
          opacity={isHovered || isFocused ? 1 : 0.75}
        />
      </mesh>

      {/* Glow */}
      <mesh>
        <sphereGeometry args={[node.size * 1.8, 8, 8]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={isHovered ? 0.15 : 0.04}
        />
      </mesh>

      {/* Label on hover */}
      {(isHovered || isFocused) && (
        <Text
          position={[0, node.size + 0.5, 0]}
          fontSize={0.4}
          color="white"
          anchorX="center"
          anchorY="bottom"
          font="/fonts/inter.woff"
          outlineWidth={0.03}
          outlineColor="#000000"
        >
          {node.term}
        </Text>
      )}
    </group>
  );
}

// ─── Edges Component ──────────────────────────────────────
function GraphEdges({
  edges,
  nodes,
  hoveredId,
}: {
  edges: GraphEdge[];
  nodes: Map<string, GraphNode>;
  hoveredId: string | null;
}) {
  const lineGeometries = useMemo(() => {
    return edges
      .map((edge) => {
        const source = nodes.get(edge.source);
        const target = nodes.get(edge.target);
        if (!source || !target) return null;

        const isHighlighted =
          hoveredId === edge.source || hoveredId === edge.target;

        return {
          points: [
            new THREE.Vector3(source.x, source.y, source.z),
            new THREE.Vector3(target.x, target.y, target.z),
          ],
          opacity: isHighlighted ? 0.4 : 0.06,
          color: isHighlighted
            ? getCategoryColor(source.category)
            : "#666666",
        };
      })
      .filter(Boolean) as {
      points: THREE.Vector3[];
      opacity: number;
      color: string;
    }[];
  }, [edges, nodes, hoveredId]);

  return (
    <group>
      {lineGeometries.map((line, i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[
                new Float32Array([
                  line.points[0].x,
                  line.points[0].y,
                  line.points[0].z,
                  line.points[1].x,
                  line.points[1].y,
                  line.points[1].z,
                ]),
                3,
              ]}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color={line.color}
            transparent
            opacity={line.opacity}
          />
        </line>
      ))}
    </group>
  );
}

// ─── Background Stars ─────────────────────────────────────
function BackgroundStars() {
  const starPositions = useMemo(() => {
    const positions = new Float32Array(3000);
    for (let i = 0; i < 3000; i++) {
      positions[i] = (Math.random() - 0.5) * 100;
    }
    return positions;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[starPositions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#ffffff" transparent opacity={0.4} />
    </points>
  );
}

// ─── Camera Auto-Rotate ───────────────────────────────────
function CameraRig() {
  const { camera } = useThree();
  
  useFrame((state) => {
    if (!state.controls) {
      camera.position.x = Math.cos(state.clock.elapsedTime * 0.05) * 30;
      camera.position.z = Math.sin(state.clock.elapsedTime * 0.05) * 30;
      camera.lookAt(0, 0, 0);
    }
  });

  return null;
}

// ─── Scene ────────────────────────────────────────────────
function UniverseScene({
  maxTerms,
  onTermClick,
}: {
  maxTerms: number;
  onTermClick: (id: string) => void;
}) {
  const { hoveredNodeId, setHoveredNodeId } = useGlossaryStore();

  const { nodes, edges } = useMemo(
    () => computeGraphData(allTerms, maxTerms),
    [maxTerms]
  );

  const nodeMap = useMemo(
    () => new Map(nodes.map((n) => [n.id, n])),
    [nodes]
  );

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={0.5} />
      <pointLight
        position={[-10, -10, -10]}
        intensity={0.3}
        color="#9945FF"
      />
      <pointLight position={[0, 10, -10]} intensity={0.2} color="#14F195" />

      <BackgroundStars />

      {/* Category centers as floating labels */}
      {(() => {
        const categories = [...new Set(nodes.map((n) => n.category))];
        return categories.map((cat) => {
          const catNodes = nodes.filter((n) => n.category === cat);
          const cx =
            catNodes.reduce((s, n) => s + n.x, 0) / catNodes.length;
          const cy =
            catNodes.reduce((s, n) => s + n.y, 0) / catNodes.length + 3;
          const cz =
            catNodes.reduce((s, n) => s + n.z, 0) / catNodes.length;

          return (
            <Float key={cat} speed={1} floatIntensity={0.5}>
              <Text
                position={[cx, cy, cz]}
                fontSize={0.5}
                color={getCategoryColor(cat)}
                anchorX="center"
                anchorY="middle"
                font="/fonts/inter.woff"
                outlineWidth={0.02}
                outlineColor="#000000"
                fillOpacity={0.4}
              >
                {cat.toUpperCase().replace(/-/g, " ")}
              </Text>
            </Float>
          );
        });
      })()}

      <GraphEdges edges={edges} nodes={nodeMap} hoveredId={hoveredNodeId} />

      {nodes.map((node) => (
        <TermNode
          key={node.id}
          node={node}
          isHovered={hoveredNodeId === node.id}
          isFocused={false}
          onHover={setHoveredNodeId}
          onClick={onTermClick}
        />
      ))}

      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        maxDistance={60}
        minDistance={5}
        autoRotate
        autoRotateSpeed={0.3}
      />
    </>
  );
}

// ─── Main Page ────────────────────────────────────────────
export default function UniversePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { locale } = useGlossaryStore();
  const [maxTerms, setMaxTerms] = useState(150);
  const [showInfo, setShowInfo] = useState(true);

  const handleTermClick = useCallback(
    (id: string) => {
      router.push(`/term/${id}`);
    },
    [router]
  );

  // Category legend
  const categoriesUsed = useMemo(() => {
    const { nodes } = computeGraphData(allTerms, maxTerms);
    const cats = [...new Set(nodes.map((n) => n.category))];
    return cats.map((c) => ({
      id: c,
      color: getCategoryColor(c),
      label: c
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" "),
    }));
  }, [maxTerms]);

  return (
    <main className="relative h-screen overflow-hidden bg-[#030014]">
      <Navbar />
      <SearchOverlay />

      {/* Canvas */}
      <div className="absolute inset-0">
        <Canvas
          camera={{ position: [0, 10, 30], fov: 60 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: false }}
        >
          <color attach="background" args={["#030014"]} />
          <fog attach="fog" args={["#030014", 40, 70]} />
          <Suspense fallback={null}>
            <UniverseScene
              maxTerms={maxTerms}
              onTermClick={handleTermClick}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* HUD Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-24 left-6 pointer-events-auto"
        >
          <h1 className="text-2xl font-bold text-white/80">
            {t(locale, "universe.title")}
          </h1>
          <p className="text-xs text-white/30 mt-1 max-w-xs">
            {t(locale, "universe.subtitle")}
          </p>
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-6 left-6 pointer-events-auto flex items-center gap-3"
        >
          <Link
            href="/explore"
            className="flex items-center gap-2 px-4 py-2 rounded-xl glass text-white/60 text-sm hover:text-white transition-colors"
          >
            <ArrowLeft size={14} />
            Explorer
          </Link>

          <button
            onClick={() => setMaxTerms((m) => (m === 150 ? 400 : 150))}
            className="px-4 py-2 rounded-xl glass text-white/60 text-sm hover:text-white transition-colors"
          >
            {maxTerms === 150
              ? t(locale, "universe.showAll")
              : t(locale, "universe.showTop").replace("{count}", "150")}
          </button>

          <span className="text-xs text-white/20 font-mono">
            {t(locale, "universe.termCount").replace(
              "{count}",
              maxTerms.toString()
            )}
          </span>
        </motion.div>

        {/* Instructions */}
        {showInfo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute bottom-6 right-6 pointer-events-auto"
          >
            <div className="glass rounded-xl px-4 py-3 flex items-center gap-3 max-w-sm">
              <Info size={14} className="text-[#9945FF] shrink-0" />
              <p className="text-xs text-white/40">
                {t(locale, "universe.instructions")}
              </p>
              <button
                onClick={() => setShowInfo(false)}
                className="text-white/20 hover:text-white text-xs shrink-0"
              >
                ✕
              </button>
            </div>
          </motion.div>
        )}

        {/* Category Legend */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="absolute top-24 right-6 pointer-events-auto"
        >
          <div className="glass rounded-xl p-3 max-h-[60vh] overflow-y-auto">
            <div className="text-[10px] text-white/30 font-mono uppercase tracking-wider mb-2">
              Categorias
            </div>
            <div className="space-y-1">
              {categoriesUsed.map((cat) => (
                <div
                  key={cat.id}
                  className="flex items-center gap-2 text-xs text-white/50"
                >
                  <div
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span className="truncate">{cat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
