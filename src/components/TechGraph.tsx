import { useEffect, useMemo, useRef, useState, type FocusEvent } from 'react';
import {
  Background,
  BackgroundVariant,
  BaseEdge,
  Controls,
  MarkerType,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  useViewportStore,
  type Edge,
  type EdgeProps,
  type Node,
  type NodeProps,
} from '@xyflow/react';
import { ERAS, ERA_BY_ID, type Era } from '../data/eras';
import { NODE_BY_ID, TECH_TREE } from '../data/techTree';
import {
  FAR_ZOOM,
  NODE_HEIGHT,
  NODE_WIDTH,
  OUTLINE_STEP,
  getLayout,
  getNodeState,
  layoutRoadmap,
  missingChain,
  type EraShape,
  type NodeState,
  type Point,
} from '../logic/graph';
import { edgeRouter, routePath, type Route } from '../logic/routing';
import { useGameStore, useUnlockedSet } from '../store/useGameStore';
import { MapMarginalia } from './Illustrations';
import TechNodeView, { type TechFlowNode } from './TechNode';

const FEATURED_ROADMAPS = [
  { id: 'iron', label: 'Iron' },
  { id: 'glass', label: 'Glass' },
  { id: 'ramen', label: 'Ramen' },
  { id: 'generator', label: 'Generator' },
  { id: 'sulfa_drug', label: 'Sulfa Drug' },
  { id: 'light_bulb', label: 'First Light' },
  { id: 'radio', label: 'Radio' },
  { id: 'car', label: 'Automobile' },
  { id: 'hot_air_balloon', label: 'Balloon' },
  { id: 'aircraft', label: 'Aircraft' },
  { id: 'perseus', label: 'Perseus Ship' },
  { id: 'inconel', label: 'Inconel' },
  { id: 'computer', label: 'Computer' },
  { id: 'rocket_engine_1', label: 'Rocket Engine' },
  { id: 'eva_suit', label: 'EVA Suit' },
  { id: 'satellite', label: 'Satellite' },
  { id: 'moon_rocket', label: 'Moon Rocket' },
  { id: 'lunar_rover', label: 'Lunar Rover' },
  { id: 'revival_fluid', label: 'Revival Fluid' },
] as const;

type EraFlowNode = Node<
  { era: Era; index: number; outline: string; label: Point; width: number; height: number },
  'era'
>;
type FlowNode = TechFlowNode | EraFlowNode;

function EraGroup({ data }: NodeProps<EraFlowNode>) {
  return (
    <div className="era-zone">
      <svg aria-hidden className="era-outline" width={data.width} height={data.height}>
        <path d={data.outline} />
      </svg>
      <div className="era-zone-tab" style={{ left: data.label.x, top: data.label.y }}>
        <span
          aria-hidden
          className="inline-block h-2.5 w-1.5 rounded-[1px]"
          style={{ background: `var(--era-${data.era.id})` }}
        />
        <span className="font-accent text-[10px] font-normal">
          {String(data.index + 1).padStart(2, '0')}
        </span>
        <span aria-hidden>·</span>
        <span>{data.era.name}</span>
      </div>
    </div>
  );
}

/** Closed outline through the band's sampled edges, rounded with midpoint quadratics. */
function eraOutlinePath(shape: EraShape, origin: Point): string {
  const at = (y: number, i: number): [number, number] => [
    shape.x + i * OUTLINE_STEP - origin.x,
    y - origin.y,
  ];
  const pts = [...shape.top.map(at), ...shape.bottom.map(at).reverse()];
  const mid = (a: [number, number], b: [number, number]) =>
    `${((a[0] + b[0]) / 2).toFixed(1)},${((a[1] + b[1]) / 2).toFixed(1)}`;
  let d = `M${mid(pts[pts.length - 1], pts[0])}`;
  pts.forEach((p, i) => {
    d += ` Q${p[0].toFixed(1)},${p[1].toFixed(1)} ${mid(p, pts[(i + 1) % pts.length])}`;
  });
  return `${d}Z`;
}

type RoutedFlowEdge = Edge<{ route: (source: string, target: string) => Route }, 'routed'>;

/** Draws the smooth stream (routed lazily, on first render). */
function RoutedEdge({ source, target, data, style, markerEnd }: EdgeProps<RoutedFlowEdge>) {
  return (
    <BaseEdge
      path={routePath(data!.route(source, target))}
      style={style}
      markerEnd={markerEnd}
      interactionWidth={0}
    />
  );
}

const nodeTypes = { tech: TechNodeView, era: EraGroup };
const edgeTypes = { routed: RoutedEdge };
const layout = getLayout();
const NO_HIGHLIGHT: ReadonlySet<string> = new Set();

const ERA_NODES: EraFlowNode[] = ERAS.flatMap((era, index) => {
  const shape = layout.eras[era.id];
  if (!shape) return [];
  const origin = { x: shape.x, y: Math.min(...shape.top) };
  const width = (shape.top.length - 1) * OUTLINE_STEP;
  const height = Math.max(...shape.bottom) - origin.y;
  return [
    {
      id: `era-${era.id}`,
      type: 'era',
      position: origin,
      data: {
        era,
        index,
        outline: eraOutlinePath(shape, origin),
        label: { x: shape.label.x - origin.x, y: shape.label.y - origin.y },
        width,
        height,
      },
      style: { width, height, pointerEvents: 'none' },
      selectable: false,
      draggable: false,
      focusable: false,
      zIndex: -1,
    },
  ];
});

// Perf: dashes and per-edge arrow markers cost ~8× in raster/commit while panning hundreds of
// edges, and every edge already flows left→right. Only the traced route gets arrowheads.
function edgeLook(
  sourceUnlocked: boolean,
  target: NodeState,
  highlighted: boolean,
  routeActive: boolean,
): Pick<Edge, 'style' | 'zIndex' | 'markerEnd'> {
  if (highlighted) {
    return {
      zIndex: 10,
      style: { stroke: 'var(--ready)', strokeWidth: 2.8, opacity: 1 },
      markerEnd: { type: MarkerType.ArrowClosed, color: 'var(--ready)', width: 16, height: 16 },
    };
  }
  if (routeActive) {
    return { style: { stroke: 'var(--linework-strong)', strokeWidth: 1.2, opacity: 0.22 } };
  }
  if (!sourceUnlocked) {
    return { style: { stroke: 'var(--linework-strong)', strokeWidth: 1.2, opacity: 0.45 } };
  }
  if (target === 'available') {
    return { style: { stroke: 'var(--ready)', strokeWidth: 2.2, opacity: 0.92 } };
  }
  if (target === 'unlocked') {
    return { style: { stroke: 'var(--unlocked)', strokeWidth: 2.1, opacity: 0.88 } };
  }
  return { style: { stroke: 'var(--linework-strong)', strokeWidth: 1.6, opacity: 0.78 } };
}

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const HOVER_DELAY_MS = 120;

// Hand React Flow the previous object when nothing visible changed, so it skips that node/edge.
const reuseCache = new Map<string, { sig: string; item: unknown }>();
function reuse<T>(id: string, sig: string, make: () => T): T {
  const hit = reuseCache.get(id);
  if (hit?.sig === sig) return hit.item as T;
  const item = make();
  reuseCache.set(id, { sig, item });
  return item;
}

function Graph() {
  const unlocked = useUnlockedSet();
  const selectedId = useGameStore((s) => s.selectedId);
  const select = useGameStore((s) => s.select);
  const roadmapId = useGameStore((s) => s.roadmapId);
  const setRoadmap = useGameStore((s) => s.setRoadmap);
  const theme = useGameStore((s) => s.theme);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const containerRef = useRef<HTMLDivElement>(null);
  const { setCenter, fitView, getZoom } = useReactFlow();
  const zoomedOut = useViewportStore((s) => s.transform[2] < FAR_ZOOM);

  const activeLayout = useMemo(() => (roadmapId ? layoutRoadmap(roadmapId) : layout), [roadmapId]);
  const visibleTech = useMemo(
    () => (roadmapId ? TECH_TREE.filter((t) => Boolean(activeLayout.nodes[t.id])) : TECH_TREE),
    [roadmapId, activeLayout],
  );
  const roadmapGoal = roadmapId ? NODE_BY_ID.get(roadmapId) : undefined;

  // Highlight missing prerequisite route on hover OR selection (for touch & keyboard users).
  const routeTargetId =
    hoverId && getNodeState(hoverId, unlocked) === 'locked'
      ? hoverId
      : selectedId && getNodeState(selectedId, unlocked) === 'locked'
        ? selectedId
        : null;

  const highlighted = useMemo(
    () => (routeTargetId ? missingChain(routeTargetId, unlocked) : NO_HIGHLIGHT),
    [routeTargetId, unlocked],
  );

  const routeActive = highlighted.size > 0;

  const nodes = useMemo<FlowNode[]>(
    () => [
      ...(roadmapId ? [] : ERA_NODES),
      ...visibleTech.map((tech): TechFlowNode => {
        const state = getNodeState(tech.id, unlocked);
        const isHighlighted = highlighted.has(tech.id);
        const selected = tech.id === selectedId;
        const isGoal = tech.id === roadmapId;
        const pos = activeLayout.nodes[tech.id];
        return reuse(
          tech.id,
          `${state}|${isHighlighted}|${selected}|${isGoal}|${pos.x},${pos.y}`,
          () => ({
            id: tech.id,
            type: 'tech',
            position: pos,
            data: { tech, state, highlighted: isHighlighted, isGoal },
            selected,
            draggable: false,
            connectable: false,
            ariaLabel: `${tech.name}, ${ERA_BY_ID[tech.era].name} era, ${state}${tech.fictional ? ', fictional' : ''}`,
          }),
        );
      }),
    ],
    [roadmapId, visibleTech, activeLayout, unlocked, highlighted, selectedId],
  );

  const routeOf = useMemo(() => edgeRouter(activeLayout.nodes), [activeLayout]);

  const edges = useMemo<RoutedFlowEdge[]>(
    () =>
      visibleTech.flatMap((tech) =>
        tech.prerequisites
          .filter((p) => Boolean(activeLayout.nodes[p]))
          .map((p) => {
            const id = `${p}->${tech.id}`;
            const look = [
              unlocked.has(p),
              getNodeState(tech.id, unlocked),
              highlighted.has(p) && highlighted.has(tech.id),
              routeActive,
            ] as const;
            return reuse(id, `${roadmapId ?? ''}|${look.join('|')}`, () => ({
              id,
              source: p,
              target: tech.id,
              type: 'routed' as const,
              data: { route: routeOf },
              selectable: false,
              focusable: false,
              interactionWidth: 0,
              ...edgeLook(...look),
            }));
          }),
      ),
    [visibleTech, activeLayout, roadmapId, routeOf, unlocked, highlighted, routeActive],
  );

  // When entering a focused Dr. Stone roadmap, frame the entire converging tree in view.
  useEffect(() => {
    if (!roadmapId) return;
    const timer = setTimeout(() => {
      void fitView({
        padding: { top: 0.26, right: 0.08, bottom: 0.12, left: 0.08 },
        maxZoom: 0.88,
        duration: prefersReducedMotion() ? 0 : 380,
      });
    }, 30);
    return () => clearTimeout(timer);
  }, [roadmapId, fitView]);

  useEffect(() => {
    if (roadmapId && selectedId === roadmapId) return;
    const p = selectedId ? activeLayout.nodes[selectedId] : undefined;
    if (!p) return;
    const zoom = Math.max(getZoom(), 0.72);
    // On narrow screens, shift the camera target down so the node stays visible above the bottom sheet.
    const isPhone = window.innerWidth < 768;
    const containerHeight = containerRef.current?.clientHeight ?? 600;
    const phoneYOffset = isPhone ? (containerHeight * 0.22) / zoom : 0;
    void setCenter(p.x + NODE_WIDTH / 2, p.y + NODE_HEIGHT / 2 + phoneYOffset, {
      zoom,
      duration: prefersReducedMotion() ? 0 : 350,
    });
  }, [selectedId, roadmapId, activeLayout, setCenter, getZoom]);

  // Keyboard users tab onto nodes; treat focus like a click so the info panel follows.
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    const id = (e.target as HTMLElement).closest<HTMLElement>('.react-flow__node-tech')?.dataset.id;
    if (id && id !== selectedId) select(id);
  };

  return (
    <div ref={containerRef} className="research-map min-h-0 min-w-0 flex-1" onFocus={onFocus}>
      <MapMarginalia />
      <div className="pointer-events-auto absolute top-3 right-3 left-3 z-10 max-w-4xl rounded-[5px] border border-linework/75 bg-paper/92 px-3 py-2 shadow-xs backdrop-blur-[2px]">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
          <div className="font-subtitle text-xl leading-none font-bold tracking-wide text-ink sm:text-2xl">
            {roadmapGoal ? `Roadmap to ${roadmapGoal.name}` : 'Research map'}
          </div>
          {roadmapGoal ? (
            <span className="font-accent text-[9.5px] tracking-[0.06em] text-ready-ink uppercase">
              {visibleTech.filter((t) => unlocked.has(t.id)).length}/{visibleTech.length} built
            </span>
          ) : (
            <span className="text-[11px] text-muted">
              Stone Age to Space Travel — pick a roadmap or explore the full sheet.
            </span>
          )}
          {routeActive && (
            <span className="ml-auto inline-flex items-center rounded-[3px] border border-ready/70 bg-ready-soft px-1.5 py-0.5 font-accent text-[8.5px] tracking-[0.06em] text-ready-ink uppercase">
              Missing route
            </span>
          )}
        </div>
        <div
          className="strip-scroll mt-2 flex items-center gap-1 overflow-x-auto pb-0.5"
          role="group"
          aria-label="Roadmaps"
        >
          <button
            type="button"
            onClick={() => setRoadmap(null)}
            aria-pressed={!roadmapId}
            className={`shrink-0 cursor-pointer rounded-[3px] border px-2 py-0.5 font-subtitle text-[11px] font-bold tracking-wider whitespace-nowrap uppercase transition-colors focus-visible:outline-2 focus-visible:outline-selected ${
              !roadmapId
                ? 'border-unlocked bg-unlocked-band text-unlocked-ink'
                : 'border-linework-strong bg-page text-muted hover:bg-raised hover:text-ink'
            }`}
          >
            Full map
          </button>
          {FEATURED_ROADMAPS.map(({ id, label }, idx) => {
            const done = unlocked.has(id);
            const active = roadmapId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setRoadmap(active ? null : id)}
                aria-pressed={active}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-[3px] border px-2 py-0.5 font-subtitle text-[11px] font-bold tracking-wider whitespace-nowrap uppercase transition-colors focus-visible:outline-2 focus-visible:outline-selected ${
                  active
                    ? 'border-ready bg-ready-band text-ready-ink'
                    : done
                      ? 'border-unlocked/60 bg-unlocked-soft text-unlocked-ink hover:bg-unlocked-band/60'
                      : 'border-linework bg-page text-muted hover:bg-raised hover:text-ink'
                }`}
              >
                <span aria-hidden className="font-mono text-[9.5px] opacity-65">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{label}</span>
                {done && <span aria-hidden>✓</span>}
              </button>
            );
          })}
        </div>
      </div>
      <ReactFlow<FlowNode, RoutedFlowEdge>
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        fitViewOptions={{
          nodes: [{ id: 'fire' }, { id: 'stone_tools' }, { id: 'pottery' }, { id: 'charcoal' }],
          padding: 0.35,
          maxZoom: 0.85,
        }}
        minZoom={0.15}
        maxZoom={1.75}
        nodesDraggable={false}
        onlyRenderVisibleElements={!zoomedOut}
        nodesConnectable={false}
        edgesFocusable={false}
        autoPanOnNodeFocus={false}
        onNodeClick={(_, n) => n.type === 'tech' && select(n.id)}
        onNodeMouseEnter={(e, n) => {
          window.clearTimeout(hoverTimer.current);
          // Ignore drag-sweeps; only highlight a route once the pointer rests on a card.
          if (n.type !== 'tech' || e.buttons) return;
          hoverTimer.current = window.setTimeout(() => setHoverId(n.id), HOVER_DELAY_MS);
        }}
        onNodeMouseLeave={() => {
          window.clearTimeout(hoverTimer.current);
          setHoverId(null);
        }}
        onPaneClick={() => select(null)}
        forceColorMode={theme ?? undefined}
        aria-label="Research map"
      >
        <Background
          variant={BackgroundVariant.Cross}
          gap={64}
          size={3}
          color="var(--linework)"
          style={{ opacity: 0.45 }}
        />
        <Controls showInteractive={false} />
        <MiniMap<FlowNode>
          className="max-md:hidden!"
          pannable
          zoomable
          ariaLabel="Overview map of the research map"
          nodeColor={(n) => {
            if (n.type !== 'tech') return 'transparent';
            if (n.data.state === 'available') return 'var(--ready)';
            if (n.data.state === 'unlocked') return 'var(--unlocked)';
            return 'var(--linework-strong)';
          }}
        />
      </ReactFlow>
    </div>
  );
}

export default function TechGraph() {
  return (
    <ReactFlowProvider>
      <Graph />
    </ReactFlowProvider>
  );
}
