import { buttonVariants } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { cn } from "@/utils";
import {
  ArrowRightIcon,
  CalendarIcon,
  LayoutGridIcon,
  BellIcon,
  UsersIcon,
  Bug,
  Clock,
  User,
  CheckCircle2,
  AlertCircle,
  GitPullRequest,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./card";
import { Input } from "./input";
import { Integrations } from "./integrations";
import { Label } from "./label";
import { AnimatedList, AnimatedListItem } from "./animated-list";

export const CARDS = [
  {
    Icon: LayoutGridIcon,
    name: "Organize Tasks",
    description:
      "Create and manage tasks using intuitive kanban boards with drag-and-drop functionality.",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-1",
    background: (
      <Card className="absolute top-10 left-10 origin-top rounded-none rounded-tl-md transition-all duration-300 ease-out [mask-image:linear-gradient(to_top,transparent_0%,#000_100%)] group-hover:scale-105 border border-border border-r-0">
        <CardHeader>
          <CardTitle>Create New Task</CardTitle>
          <CardDescription>Add tasks to your workflow</CardDescription>
        </CardHeader>
        <CardContent className="-mt-4">
          <Label>Task Title</Label>
          <Input
            type="text"
            placeholder="Enter task title..."
            className="w-full focus-visible:ring-0 focus-visible:ring-transparent"
          />
        </CardContent>
      </Card>
    ),
  },
  {
    Icon: BellIcon,
    name: "Smart Notifications",
    description:
      "Stay updated with intelligent task notifications including due dates, priorities, and assignments.",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-2",
    background: (
      <div className="absolute right-10 top-10 w-[70%] origin-top transition-all duration-300 ease-out [mask-image:linear-gradient(to_top,transparent_20%,#000_100%)] group-hover:scale-105">
        <AnimatedList delay={800} className="w-full gap-2">
          <div className="flex items-center justify-between gap-3 px-3 py-2 bg-muted/50 rounded-lg border border-border/40 hover:bg-muted/80 transition-colors">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500/20">
                <Clock className="h-4 w-4 text-blue-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-neutral-200 truncate">
                  Design review meeting
                </p>
                <p className="text-xs text-neutral-400">Today at 2:30 PM</p>
              </div>
            </div>
            <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded whitespace-nowrap">
              High
            </span>
          </div>
          <div className="flex items-center justify-between gap-3 px-3 py-2 bg-muted/50 rounded-lg border border-border/40 hover:bg-muted/80 transition-colors">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-500/20">
                <Bug className="h-4 w-4 text-red-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-neutral-200 truncate">
                  Critical authentication bug
                </p>
                <p className="text-xs text-neutral-400">
                  Assigned to you • Tomorrow
                </p>
              </div>
            </div>
            <span className="text-xs bg-red-500/20 text-red-300 px-2 py-1 rounded whitespace-nowrap">
              Urgent
            </span>
          </div>
          <div className="flex items-center justify-between gap-3 px-3 py-2 bg-muted/50 rounded-lg border border-border/40 hover:bg-muted/80 transition-colors">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-500/20">
                <User className="h-4 w-4 text-purple-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-neutral-200 truncate">
                  Sarah mentioned you
                </p>
                <p className="text-xs text-neutral-400">
                  In "API Integration" • Dec 1
                </p>
              </div>
            </div>
            <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded whitespace-nowrap">
              Medium
            </span>
          </div>
          <div className="flex items-center justify-between gap-3 px-3 py-2 bg-muted/50 rounded-lg border border-border/40 hover:bg-muted/80 transition-colors">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500/20">
                <GitPullRequest className="h-4 w-4 text-green-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-neutral-200 truncate">
                  PR review: Dashboard UI
                </p>
                <p className="text-xs text-neutral-400">By John Doe • Nov 29</p>
              </div>
            </div>
            <span className="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded whitespace-nowrap">
              Normal
            </span>
          </div>
          <div className="flex items-center justify-between gap-3 px-3 py-2 bg-muted/50 rounded-lg border border-border/40 hover:bg-muted/80 transition-colors">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500/20">
                <AlertCircle className="h-4 w-4 text-amber-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-neutral-200 truncate">
                  Database backup needed
                </p>
                <p className="text-xs text-neutral-400">
                  Due tomorrow at 12:00 AM
                </p>
              </div>
            </div>
            <span className="text-xs bg-amber-500/20 text-amber-300 px-2 py-1 rounded whitespace-nowrap">
              Medium
            </span>
          </div>
          <div className="flex items-center justify-between gap-3 px-3 py-2 bg-muted/50 rounded-lg border border-border/40 hover:bg-muted/80 transition-colors">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-neutral-200 truncate">
                  Task completed: API docs
                </p>
                <p className="text-xs text-neutral-400">By you • 30 mins ago</p>
              </div>
            </div>
            <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-1 rounded whitespace-nowrap">
              Completed
            </span>
          </div>
        </AnimatedList>
      </div>
    ),
  },
  {
    Icon: UsersIcon,
    name: "Real-Time Collaboration",
    description:
      "Work together with your team in real-time with live updates and comments.",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-2 max-w-full overflow-hidden",
    background: (
      <Integrations className="absolute right-2 pl-28 md:pl-0 top-4 h-[300px] w-[600px] border-none transition-all duration-300 ease-out [mask-image:linear-gradient(to_top,transparent_10%,#000_100%)] group-hover:scale-105" />
    ),
  },
  {
    Icon: CalendarIcon,
    name: "Timeline & Deadlines",
    description:
      "Track project timelines and never miss a deadline with integrated calendar view.",
    className: "col-span-3 lg:col-span-1",
    href: "#",
    cta: "Learn more",
    background: (
      <Calendar
        mode="single"
        selected={new Date(2022, 4, 11, 0, 0, 0)}
        className="absolute right-0 top-10 origin-top rounded-md border border-border transition-all duration-300 ease-out [mask-image:linear-gradient(to_top,transparent_40%,#000_100%)] group-hover:scale-105"
      />
    ),
  },
];

const BentoGrid = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "grid w-full auto-rows-[22rem] grid-cols-3 gap-4",
        className
      )}
    >
      {children}
    </div>
  );
};

const BentoCard = ({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
}: {
  name: string;
  className: string;
  background: ReactNode;
  Icon: any;
  description: string;
  href: string;
  cta: string;
}) => (
  <div
    key={name}
    className={cn(
      "group relative col-span-3 flex flex-col justify-between border border-border/60 overflow-hidden rounded-xl",
      "bg-black [box-shadow:0_-20px_80px_-20px_#ffffff1f_inset]",
      className
    )}
  >
    <div>{background}</div>
    <div className="pointer-events-none z-10 flex flex-col gap-1 p-6 transition-all duration-300 group-hover:-translate-y-10">
      <Icon className="h-12 w-12 origin-left text-neutral-700 transition-all duration-300 ease-in-out group-hover:scale-75" />
      <h3 className="text-xl font-semibold text-neutral-300">{name}</h3>
      <p className="max-w-lg text-neutral-400">{description}</p>
    </div>

    <div
      className={cn(
        "absolute bottom-0 flex w-full translate-y-10 flex-row items-center p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
      )}
    >
      <Link
        href={href}
        className={buttonVariants({
          size: "sm",
          variant: "ghost",
          className: "cursor-pointer",
        })}
      >
        {cta}
        <ArrowRightIcon className="ml-2 h-4 w-4" />
      </Link>
    </div>
    <div className="pointer-events-none absolute inset-0 transition-all duration-300 group-hover:bg-black/[.03] group-hover:dark:bg-neutral-800/10" />
  </div>
);

export { BentoCard, BentoGrid };
