"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import {
  Plus,
  ClipboardList,
  FolderKanban,
  Users,
  Activity,
  Clock,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

// ===== MOCK DATA =====

const stats = {
  myTasks: { value: 18, change: 12, trend: "up" },
  overdue: { value: 4, change: 50, trend: "up" },
  projects: { value: 6, change: 8, trend: "up" },
  boards: { value: 11, change: 22, trend: "up" },
};

const statsTrend = {
  myTasks: [
    { day: "Mon", value: 2 },
    { day: "Tue", value: 3 },
    { day: "Wed", value: 4 },
    { day: "Thu", value: 3 },
    { day: "Fri", value: 5 },
  ],
  overdue: [
    { day: "Mon", value: 1 },
    { day: "Tue", value: 1 },
    { day: "Wed", value: 2 },
    { day: "Thu", value: 3 },
    { day: "Fri", value: 4 },
  ],
  projects: [
    { day: "Mon", value: 4 },
    { day: "Tue", value: 4 },
    { day: "Wed", value: 5 },
    { day: "Thu", value: 6 },
    { day: "Fri", value: 6 },
  ],
  boards: [
    { day: "Mon", value: 8 },
    { day: "Tue", value: 9 },
    { day: "Wed", value: 9 },
    { day: "Thu", value: 10 },
    { day: "Fri", value: 11 },
  ],
};

const tasksTrend = [
  { day: "Mon", created: 5, completed: 2 },
  { day: "Tue", created: 7, completed: 4 },
  { day: "Wed", created: 4, completed: 5 },
  { day: "Thu", created: 6, completed: 3 },
  { day: "Fri", created: 8, completed: 6 },
  { day: "Sat", created: 3, completed: 2 },
  { day: "Sun", created: 2, completed: 3 },
];

const tasksByStatus = [
  { status: "Backlog", count: 8 },
  { status: "In Progress", count: 10 },
  { status: "Review", count: 4 },
  { status: "Done", count: 15 },
];

const recentActivity = [
  {
    id: 1,
    type: "task_completed",
    title: "Task #234 marked as Done",
    actor: "You",
    timeAgo: "10 min ago",
  },
  {
    id: 2,
    type: "task_created",
    title: 'Created task "Design onboarding flow"',
    actor: "You",
    timeAgo: "1 hr ago",
  },
  {
    id: 3,
    type: "board_updated",
    title: 'Updated board "Marketing Q1"',
    actor: "Linh",
    timeAgo: "3 hrs ago",
  },
  {
    id: 4,
    type: "member_invited",
    title: 'Invited "hung@acme.io" to workspace',
    actor: "You",
    timeAgo: "Yesterday",
  },
  {
    id: 5,
    type: "task_created",
    title: 'Created task "Refine workspace roles"',
    actor: "You",
    timeAgo: "2 days ago",
  },
  {
    id: 6,
    type: "task_created",
    title: 'Created task "Refine workspace roles"',
    actor: "You",
    timeAgo: "2 days ago",
  },
];

// ===== PAGE COMPONENT =====

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Stats Row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* My Tasks */}
        <Card>
          <CardContent>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="h-8 w-8 rounded-lg bg-white/10 flex items-center justify-center">
                    <ClipboardList className="h-4 w-4 text-blue-400" />
                  </div>
                  <p className="text-xs font-medium text-muted-foreground">My Tasks</p>
                </div>
                <p className="text-2xl font-bold tracking-tight mb-1">{stats.myTasks.value}</p>
                <p className="text-xs text-muted-foreground line-clamp-1">Tasks assigned to you.</p>
              </div>
              <div className="flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-500/15 px-2 py-0.5 rounded whitespace-nowrap">
                <TrendingUp className="h-3 w-3" />
                <span>+{stats.myTasks.change}%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Overdue */}
        <Card>
          <CardContent>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="h-8 w-8 rounded-lg bg-white/10 flex items-center justify-center">
                    <Clock className="h-4 w-4 text-red-400" />
                  </div>
                  <p className="text-xs font-medium text-muted-foreground">Overdue</p>
                </div>
                <p className="text-2xl font-bold tracking-tight text-red-400 mb-1">
                  {stats.overdue.value}
                </p>
                <p className="text-xs text-muted-foreground line-clamp-1">Missed due dates.</p>
              </div>
              <div className="flex items-center gap-1 text-xs font-medium text-red-400 bg-red-500/15 px-2 py-0.5 rounded whitespace-nowrap">
                <TrendingUp className="h-3 w-3" />
                <span>+{stats.overdue.change}%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Projects */}
        <Card>
          <CardContent>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="h-8 w-8 rounded-lg bg-white/10 flex items-center justify-center">
                    <FolderKanban className="h-4 w-4 text-emerald-400" />
                  </div>
                  <p className="text-xs font-medium text-muted-foreground">Projects</p>
                </div>
                <p className="text-2xl font-bold tracking-tight mb-1">{stats.projects.value}</p>
                <p className="text-xs text-muted-foreground line-clamp-1">Active in workspace.</p>
              </div>
              <div className="flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-500/15 px-2 py-0.5 rounded whitespace-nowrap">
                <TrendingUp className="h-3 w-3" />
                <span>+{stats.projects.change}%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Boards */}
        <Card>
          <CardContent>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="h-8 w-8 rounded-lg bg-white/10 flex items-center justify-center">
                    <CheckCircle2 className="h-4 w-4 text-violet-400" />
                  </div>
                  <p className="text-xs font-medium text-muted-foreground">Boards</p>
                </div>
                <p className="text-2xl font-bold tracking-tight mb-1">{stats.boards.value}</p>
                <p className="text-xs text-muted-foreground line-clamp-1">Kanban boards using.</p>
              </div>
              <div className="flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-500/15 px-2 py-0.5 rounded whitespace-nowrap">
                <TrendingUp className="h-3 w-3" />
                <span>+{stats.boards.change}%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row (2 chart full width section) */}
      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        {/* Tasks Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Tasks created vs completed
            </CardTitle>
            <CardDescription>Last 7 days of activity in this workspace.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              className="h-[260px] w-full"
              config={{
                created: {
                  label: "Created",
                  color: "hsl(217 91% 60%)",
                },
                completed: {
                  label: "Completed",
                  color: "hsl(142 71% 45%)",
                },
              }}
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={tasksTrend}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
                  <YAxis tickLine={false} axisLine={false} tickMargin={8} allowDecimals={false} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area
                    type="monotone"
                    dataKey="created"
                    stroke="var(--color-created)"
                    fill="var(--color-created)"
                    fillOpacity={0.25}
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="completed"
                    stroke="var(--color-completed)"
                    fill="var(--color-completed)"
                    fillOpacity={0.25}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Tasks by Status */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" />
              Tasks by status
            </CardTitle>
            <CardDescription>Distribution of tasks in the current sprint.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              className="h-[260px] w-full"
              config={{
                count: {
                  label: "Tasks",
                  color: "hsl(268 83% 65%)",
                },
              }}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={tasksByStatus}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="status" tickLine={false} axisLine={false} tickMargin={8} />
                  <YAxis tickLine={false} axisLine={false} tickMargin={8} allowDecimals={false} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]} fill="var(--color-count)" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity (full width, ScrollArea đúng) */}
      <Card className="flex h-[360px] flex-col">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Recent Activity</CardTitle>
          <CardDescription>Latest updates from your workspace.</CardDescription>
        </CardHeader>

        <CardContent className="grow overflow-auto p-0">
          <ScrollArea className="h-full px-4">
            <div className="space-y-4 py-4">
              {recentActivity.map((item) => (
                <div key={item.id} className="flex items-start gap-3 text-sm">
                  <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="font-medium leading-snug">{item.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.actor} • {item.timeAgo}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
