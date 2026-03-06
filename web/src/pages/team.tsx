import { Activity, Search, Shield, UserPlus, UsersIcon } from 'lucide-react'
import { Text } from '../components/ui/text'
import Card from '../components/ui/card'
import { useCurrentWorkspace } from '../stores/workspace-store'
import { Button } from '../components/ui/button'
import { InviteMemberDialog } from '../contexts/workspace-members/components/invite-member-dialog'
import { Input } from '../components/ui/input'
import { useUsersMock } from '../mock/mock-users'
import { useProjectsMock } from '../mock/mock-projects'
import { useTasksMock } from '../mock/mock-tasks'
import { useWorkspaceMock } from '../mock/mock-workspaces'
import Skeleton from '../components/ui/skeleton'
import { MembersDesktopTable } from '../contexts/workspace-members/components/members-desktop-table'
import type { WorkspaceMember } from '../contexts/workspace-members/models/workspace-member'
import { MobileCardsList } from '../contexts/workspace-members/components/mobile-cards-list'

export function Team() {
  const { currentWorkspaceId } = useCurrentWorkspace()
  const { users, isLoadingUsers } = useUsersMock()
  const { projects } = useProjectsMock()
  const { tasks } = useTasksMock()
  const { workspace } = useWorkspaceMock(currentWorkspaceId as string)

  const filteredUsers = workspace?.members

  const membersStatCards = [
    {
      icon: UsersIcon,
      title: 'Total Members',
      value: workspace?.members.length,
      bgColor: 'bg-blue-500/10',
      iconColor: 'text-blue-500',
    },
    {
      icon: Activity,
      title: 'Active Projects',
      value: projects?.filter(
        (p) => p.status !== 'CANCELLED' && p.status !== 'COMPLETED'
      ).length,
      bgColor: 'bg-emerald-100 dark:bg-emerald-500/10',
      iconColor: 'text-emerald-500 dark:text-emerald-200',
    },
    {
      icon: Shield,
      title: 'Total Tasks',
      value: tasks.length,
      bgColor: 'bg-purple-100 dark:bg-purple-500/10',
      iconColor: 'text-purple-500 dark:text-purple-200',
    },
  ]

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <Text as="h1" variant="heading-medium" className="sm:text-2xl mb-1">
            Team
          </Text>
          <Text
            variant="paragraph-small"
            className="text-gray-500 dark:text-zinc-400"
          >
            Manage team members and their contributions
          </Text>
        </div>
        <InviteMemberDialog
          trigger={<Button icon={UserPlus}>Invite Member</Button>}
        />
      </div>

      {/* Stats Cards */}
      <div className="flex flex-wrap gap-4">
        {/* Total Members */}
        {!isLoadingUsers &&
          membersStatCards.map((stat) => (
            <Card
              key={stat.title}
              className="max-sm:w-full dark:bg-linear-to-br dark:from-zinc-800/70 dark:to-zinc-900/50 rounded-lg p-6 transition duration-400"
            >
              <div className="flex items-center justify-between gap-8 md:gap-22">
                <div>
                  <Text
                    as="p"
                    variant="paragraph-small"
                    className="text-gray-500 dark:text-zinc-400"
                  >
                    {stat.title}
                  </Text>
                  <Text as="p" variant="heading-medium" className="font-bold">
                    {stat.value}
                  </Text>
                </div>
                <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                  <stat.icon className={`size-4 ${stat.iconColor}`} />
                </div>
              </div>
            </Card>
          ))}

        {isLoadingUsers &&
          Array.from({ length: 3 }).map(() => (
            <Skeleton className="w-64 h-24" rounded="lg" />
          ))}
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Input icon={Search} placeholder="Search team members..." />
      </div>

      {/* Team Members */}
      <div className="w-full">
        {filteredUsers?.length === 0 ? (
          <div className="col-span-full text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-200 dark:bg-zinc-800 rounded-full flex items-center justify-center">
              <UsersIcon className="w-12 h-12 text-gray-400 dark:text-zinc-500" />
            </div>
            <Text
              as="h3"
              variant="heading-medium"
              className="font-semibold mb-2"
            >
              {users.length === 0
                ? 'No team members yet'
                : 'No members match your search'}
            </Text>
            <Text as="p" className="text-gray-500 dark:text-zinc-400 mb-6">
              {users.length === 0
                ? 'Invite team members to start collaborating'
                : 'Try adjusting your search term'}
            </Text>
          </div>
        ) : (
          <div className="max-w-4xl w-full">
            {/* Desktop Table */}
            <MembersDesktopTable
              users={filteredUsers as WorkspaceMember[]}
              isLoadingUsers={isLoadingUsers}
            />

            {/* Mobile Cards */}
            <MobileCardsList
              users={filteredUsers as WorkspaceMember[]}
              isLoadingUsers={isLoadingUsers}
            />
          </div>
        )}
      </div>
    </div>
  )
}
