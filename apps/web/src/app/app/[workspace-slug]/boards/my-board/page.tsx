"use client";

import * as React from "react";
import { useRouter, useParams } from "next/navigation";
import { FolderKanban, KanbanSquare, ArrowRight } from "lucide-react";

import { cn } from "@/utils";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

// ===== TYPES THEO SCHEMA CỦA BẠN =====

type Board = {
  id: string;
  name: string;
  isDefault: boolean;
  columnsCount: number;
  tasksCount: number;
  updatedAt: string;
};

type ProjectStats = {
  velocity: number;
  predictability: number;
  focus: number;
  collaboration: number;
  quality: number;
};

type VerticalMetric = {
  metric: string;
  total: number;
  done: number;
  blocked: number;
};

type Project = {
  id: string;
  workspaceId: string;
  name: string;
  key: string | null;
  description?: string | null;
  isArchived: boolean;
  boards: Board[];
  tasksCount: number;
  stats: ProjectStats;
  verticalMetrics: VerticalMetric[];
};

// ===== MOCK DATA (align với Workspace -> Project -> Board) =====

const WORKSPACE_ID = "ws_mock_1";

const MOCK_PROJECTS: Project[] = [
  {
    id: "proj_1",
    workspaceId: WORKSPACE_ID,
    name: "Platform",
    key: "PLAT",
    description: "Core platform work for the product.",
    isArchived: false,
    tasksCount: 128,
    boards: [
      {
        id: "board_1",
        name: "Product Roadmap",
        isDefault: true,
        columnsCount: 5,
        tasksCount: 46,
        updatedAt: "2h ago",
      },
      {
        id: "board_2",
        name: "Tech Debt Cleanup",
        isDefault: false,
        columnsCount: 4,
        tasksCount: 22,
        updatedAt: "Yesterday",
      },
    ],
    stats: {
      velocity: 85,
      predictability: 72,
      focus: 78,
      collaboration: 68,
      quality: 80,
    },
    verticalMetrics: [
      { metric: "Throughput", total: 40, done: 32, blocked: 3 },
      { metric: "In progress", total: 18, done: 8, blocked: 5 },
      { metric: "Blocked", total: 7, done: 1, blocked: 7 },
      { metric: "Bugs", total: 12, done: 6, blocked: 4 },
    ],
  },
  {
    id: "proj_2",
    workspaceId: WORKSPACE_ID,
    name: "Marketing",
    key: "MKT",
    description: "Campaigns, content, and growth experiments.",
    isArchived: false,
    tasksCount: 64,
    boards: [
      {
        id: "board_3",
        name: "Campaigns Q1",
        isDefault: true,
        columnsCount: 4,
        tasksCount: 31,
        updatedAt: "3h ago",
      },
      {
        id: "board_4",
        name: "Content Pipeline",
        isDefault: false,
        columnsCount: 3,
        tasksCount: 18,
        updatedAt: "Last week",
      },
    ],
    stats: {
      velocity: 70,
      predictability: 60,
      focus: 65,
      collaboration: 82,
      quality: 68,
    },
    verticalMetrics: [
      { metric: "Throughput", total: 28, done: 20, blocked: 2 },
      { metric: "In progress", total: 14, done: 5, blocked: 3 },
      { metric: "Blocked", total: 5, done: 0, blocked: 5 },
      { metric: "Bugs", total: 9, done: 4, blocked: 2 },
    ],
  },
  {
    id: "proj_3",
    workspaceId: WORKSPACE_ID,
    name: "Design System",
    key: "DS",
    description: "Foundation for UI components and design tokens.",
    isArchived: false,
    tasksCount: 42,
    boards: [
      {
        id: "board_5",
        name: "Design System Board",
        isDefault: true,
        columnsCount: 5,
        tasksCount: 42,
        updatedAt: "4h ago",
      },
    ],
    stats: {
      velocity: 62,
      predictability: 84,
      focus: 90,
      collaboration: 55,
      quality: 88,
    },
    verticalMetrics: [
      { metric: "Throughput", total: 20, done: 16, blocked: 1 },
      { metric: "In progress", total: 11, done: 4, blocked: 1 },
      { metric: "Blocked", total: 3, done: 1, blocked: 3 },
      { metric: "Bugs", total: 4, done: 3, blocked: 0 },
    ],
  },
];

export default function BoardsPage() {
  const router = useRouter();
  const params = useParams<{ "workspace-slug": string }>();
  const workspaceSlug = params["workspace-slug"] as string;

  const [selectedProjectId, setSelectedProjectId] = React.useState<string | null>(
    MOCK_PROJECTS[0]?.id ?? null,
  );

  const selectedProject = MOCK_PROJECTS.find((p) => p.id === selectedProjectId) ?? null;

  const handleOpenProjectBoard = () => {
    if (!selectedProject) return;
    const defaultBoard =
      selectedProject.boards.find((b) => b.isDefault) ?? selectedProject.boards[0];

    if (!defaultBoard) return;
    router.push(`/app/${workspaceSlug}/boards/${defaultBoard.id}`);
  };

  // Radar data
  const radarData =
    selectedProject != null
      ? [
          { metric: "Velocity", value: selectedProject.stats.velocity },
          { metric: "Predictability", value: selectedProject.stats.predictability },
          { metric: "Focus", value: selectedProject.stats.focus },
          { metric: "Collab", value: selectedProject.stats.collaboration },
          { metric: "Quality", value: selectedProject.stats.quality },
        ]
      : [];

  const verticalData = selectedProject?.verticalMetrics ?? [];

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,4fr)_minmax(0,1fr)]">
      {/* LEFT COLUMN: PROJECT LIST */}
      <Card className="h-full">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Projects</CardTitle>
          <CardDescription>
            Select a project to open its main board and see its stats.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {MOCK_PROJECTS.map((project) => {
              const defaultBoard = project.boards.find((b) => b.isDefault) ?? project.boards[0];

              const isSelected = project.id === selectedProjectId;

              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProjectId(project.id)}
                  className={cn(
                    "group flex w-full flex-col rounded-lg border bg-card/60 px-3 py-3 text-left text-sm transition",
                    "hover:border-primary/70 hover:bg-accent/40",
                    isSelected && "border-primary/80 bg-accent/60 shadow-sm",
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-2">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-primary/15 text-[10px] font-semibold uppercase text-primary">
                          {project.key ?? project.name.charAt(0)}
                        </span>
                        <p className="font-medium leading-none line-clamp-1">{project.name}</p>
                      </div>
                      {project.description && (
                        <p className="line-clamp-2 text-xs text-muted-foreground">
                          {project.description}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] uppercase text-emerald-400">
                        {project.isArchived ? "Archived" : "Active"}
                      </span>
                      <span className="text-[11px] text-muted-foreground">
                        {project.boards.length} {project.boards.length === 1 ? "board" : "boards"}
                      </span>
                    </div>
                  </div>

                  {defaultBoard && (
                    <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <KanbanSquare className="h-3 w-3" />
                        <span>Default board: {defaultBoard.name}</span>
                      </span>
                      <span>{project.tasksCount} tasks</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Action row */}
          <div className="mt-4 flex items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>
              Tip: double click a project (or use the button on the right column) to jump into its
              board.
            </span>
          </div>
        </CardContent>
      </Card>

      {/* RIGHT COLUMN: PROJECT STATS (RADAR + VERTICAL CHART) */}
      <div className="flex flex-col gap-4">
        <Card className="flex-1">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between gap-2">
              <div className="space-y-1">
                <CardTitle className="text-base font-semibold">
                  {selectedProject ? selectedProject.name : "No project selected"}
                </CardTitle>
                <CardDescription>
                  Radar view of this project&apos;s strength profile.
                </CardDescription>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="gap-2"
                disabled={!selectedProject}
                onClick={handleOpenProjectBoard}
              >
                <FolderKanban className="h-4 w-4" />
                Go to board
                <ArrowRight className="h-3 w-3" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {selectedProject ? (
              <ChartContainer
                className="h-[260px] w-full"
                config={{
                  value: {
                    label: "Score",
                    color: "hsl(217 91% 60%)", // blue – hợp dark mode
                  },
                }}
              >
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid radialLines={false} />
                    <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Radar
                      dataKey="value"
                      stroke="var(--color-value)"
                      fill="var(--color-value)"
                      fillOpacity={0.25}
                      strokeWidth={2}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </ChartContainer>
            ) : (
              <div className="flex h-[260px] items-center justify-center text-sm text-muted-foreground">
                Select a project on the left to see its radar stats.
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="flex-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Project workload breakdown</CardTitle>
            <CardDescription>
              Vertical breakdown of work: throughput, in progress, blocked, bugs.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {selectedProject ? (
              <ChartContainer
                className="h-[260px] w-full"
                config={{
                  total: {
                    label: "Total tasks",
                    color: "hsl(268 83% 65%)", // violet
                  },
                  done: {
                    label: "Done",
                    color: "hsl(142 71% 45%)", // green
                  },
                  blocked: {
                    label: "Blocked",
                    color: "hsl(0 84% 60%)", // red
                  },
                }}
              >
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart
                    layout="vertical"
                    data={verticalData}
                    margin={{ left: 40, right: 16 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" tickLine={false} axisLine={false} />
                    <YAxis
                      dataKey="metric"
                      type="category"
                      tickLine={false}
                      axisLine={false}
                      tick={{ fontSize: 11 }}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar
                      dataKey="total"
                      barSize={12}
                      radius={[4, 4, 4, 4]}
                      fill="var(--color-total)"
                    />
                    <Bar
                      dataKey="done"
                      barSize={8}
                      radius={[4, 4, 4, 4]}
                      fill="var(--color-done)"
                    />
                    <Line
                      type="monotone"
                      dataKey="blocked"
                      stroke="var(--color-blocked)"
                      strokeWidth={2}
                      dot={{ r: 3 }}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </ChartContainer>
            ) : (
              <div className="flex h-[260px] items-center justify-center text-sm text-muted-foreground">
                Select a project to see workload breakdown.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
