import { Avatar, AvatarFallback, AvatarImage } from "components/ui/avatar";
import { Badge } from "components/ui/badge";
import { Button } from "components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "components/ui/input";
import { Textarea } from "components/ui/textarea";

const SettingsWorkspacePage = async ({
  params,
}: {
  params: Promise<{ "workspace-slug": string }>;
}) => {
  const { "workspace-slug": workspaceSlug } = await params;

  const workspace = {
    name: "Acme Flow",
    slug: "acme-flow",
    description: "Kanban workspace for Acme team.",
    owner: {
      name: "John Doe",
      email: "john@example.com",
    },
    stats: {
      members: 12,
      projects: 5,
      boards: 14,
      tasks: 230,
    },
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Main content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]">
        {/* Left column */}
        <div className="flex flex-col gap-6">
          {/* Workspace profile */}
          <Card>
            <CardHeader>
              <CardTitle>Workspace profile</CardTitle>
              <CardDescription>
                This information is visible to all members in your workspace.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Logo + name */}
              <div className="flex items-center gap-4">
                <Avatar className="h-14 w-14">
                  <AvatarImage src="" alt={workspace.name} />
                  <AvatarFallback>
                    {workspace.name
                      .split(" ")
                      .map((p) => p[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-2">
                  <div className="space-y-1">
                    <label className="text-sm font-medium">Workspace name</label>
                    <Input defaultValue={workspace.name} />
                  </div>
                  <Button variant="outline" size="sm">
                    Change logo
                  </Button>
                </div>
              </div>

              {/* Slug */}
              <div className="space-y-1">
                <label className="text-sm font-medium">Workspace slug</label>
                <p className="text-xs text-muted-foreground">
                  Used in the URL: https://app.flowsphere.com/
                  <span className="font-mono">{workspace.slug}</span>
                </p>
                <div className="flex gap-2">
                  <Input className="font-mono" defaultValue={workspace.slug} disabled />
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1">
                <label className="text-sm font-medium">Description</label>
                <Textarea
                  rows={3}
                  placeholder="Describe how your team uses this workspace..."
                  defaultValue={workspace.description}
                />
              </div>
            </CardContent>
            <CardFooter className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                Last updated just now • Visible to all members
              </p>
              <Button size="sm">Save changes</Button>
            </CardFooter>
          </Card>

          {/* Identity / meta */}
          <Card>
            <CardHeader>
              <CardTitle>Workspace identity</CardTitle>
              <CardDescription>System-level information about this workspace.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1">
                <div className="text-xs text-muted-foreground">Workspace ID</div>
                <div className="font-mono text-xs">ws_1234567890abcdef</div>
              </div>
              <div className="space-y-1">
                <div className="text-xs text-muted-foreground">Created at</div>
                <div className="text-sm">Dec 1, 2025</div>
              </div>
              <div className="space-y-1">
                <div className="text-xs text-muted-foreground">Owner</div>
                <div className="text-sm font-medium">{workspace.owner.name}</div>
                <div className="text-xs text-muted-foreground">{workspace.owner.email}</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-6">
          {/* Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Workspace overview</CardTitle>
              <CardDescription>High-level summary of your workspace.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-xs text-muted-foreground">Members</div>
                <div className="text-xl font-semibold">{workspace.stats.members}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Projects</div>
                <div className="text-xl font-semibold">{workspace.stats.projects}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Boards</div>
                <div className="text-xl font-semibold">{workspace.stats.boards}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Tasks</div>
                <div className="text-xl font-semibold">{workspace.stats.tasks}</div>
              </div>
            </CardContent>
          </Card>

          {/* Danger zone */}
          <Card className="border-destructive/30">
            <CardHeader>
              <CardTitle className="text-destructive">Danger zone</CardTitle>
              <CardDescription>
                Irreversible actions that affect the entire workspace.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="space-y-2">
                <div className="font-medium">Transfer ownership</div>
                <p className="text-xs text-muted-foreground">
                  Move workspace ownership to another member. You will become an admin instead.
                </p>
                <Button variant="outline" size="sm">
                  Transfer ownership
                </Button>
              </div>
              <div className="border-t pt-4 space-y-2">
                <div className="font-medium text-destructive">Delete workspace</div>
                <p className="text-xs text-muted-foreground">
                  This will permanently delete all projects, boards and tasks in this workspace.
                  This action cannot be undone.
                </p>
                <Button variant="destructive" size="sm">
                  Delete workspace
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SettingsWorkspacePage;
