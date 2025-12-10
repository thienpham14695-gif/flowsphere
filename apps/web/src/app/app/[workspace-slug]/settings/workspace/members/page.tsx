import Link from "next/link";

const SettingsWorkspaceMembersPage = async ({
  params,
}: {
  params: Promise<{ "workspace-slug": string }>;
}) => {
  const { "workspace-slug": workspaceSlug } = await params;

  const members = [
    { id: 1, name: "John Doe", email: "john@example.com", role: "Owner" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", role: "Admin" },
    { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "Member" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Workspace Members</h1>
        <p className="text-muted-foreground">Manage who has access to your workspace</p>
      </div>

      <div className="rounded-lg border">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="px-6 py-3 text-left text-sm font-semibold">Name</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Email</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Role</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member.id} className="border-b hover:bg-muted/50">
                <td className="px-6 py-3 text-sm">{member.name}</td>
                <td className="px-6 py-3 text-sm">{member.email}</td>
                <td className="px-6 py-3 text-sm">
                  <span className="inline-block px-2 py-1 rounded-md bg-blue-100 text-blue-700 text-xs font-medium">
                    {member.role}
                  </span>
                </td>
                <td className="px-6 py-3 text-sm">
                  <button className="text-blue-500 hover:text-blue-700">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div>
        <Link
          href={`/app/${workspaceSlug}/settings/workspace`}
          className="text-blue-500 hover:text-blue-700"
        >
          ← Back to Workspace Settings
        </Link>
      </div>
    </div>
  );
};

export default SettingsWorkspaceMembersPage;
