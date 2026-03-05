import { Activity, Search, Shield, UserPlus, UsersIcon } from 'lucide-react'
import { Text } from '../components/ui/text'
import Card from '../components/ui/card'
import { dummyUsers } from '../mock'
import { useCurrentWorkspace } from '../stores/workspace-store'
import { Button } from '../components/ui/button'
import { InviteMemberDialog } from '../contexts/workspace-members/components/invite-member-dialog'
import { Input } from '../components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table'

export function Team() {
  const users = dummyUsers
  const { currentWorkspace } = useCurrentWorkspace()

  const projects = currentWorkspace?.projects

  const tasks = currentWorkspace?.projects

  const filteredUsers = currentWorkspace?.members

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
        <Card className="max-sm:w-full dark:bg-linear-to-br dark:from-zinc-800/70 dark:to-zinc-900/50 rounded-lg p-6 transition duration-400">
          <div className="flex items-center justify-between gap-8 md:gap-22">
            <div>
              <Text
                as="p"
                variant="paragraph-small"
                className="text-gray-500 dark:text-zinc-400"
              >
                Total Members
              </Text>
              <Text as="p" variant="heading-medium" className="font-bold">
                {users.length}
              </Text>
            </div>
            <div className="p-3 rounded-xl bg-blue-100 dark:bg-blue-500/10">
              <UsersIcon className="size-4 text-blue-500 dark:text-blue-200" />
            </div>
          </div>
        </Card>

        {/* Active Projects */}
        <Card className="max-sm:w-full dark:bg-linear-to-br dark:from-zinc-800/70 dark:to-zinc-900/50 rounded-lg p-6 transition duration-400">
          <div className="flex items-center justify-between gap-8 md:gap-22">
            <div>
              <Text
                as="p"
                variant="paragraph-small"
                className="text-gray-500 dark:text-zinc-400"
              >
                Active Projects
              </Text>
              <Text as="p" variant="heading-medium" className="font-bold">
                {
                  projects?.filter(
                    (p) => p.status !== 'CANCELLED' && p.status !== 'COMPLETED'
                  ).length
                }
              </Text>
            </div>
            <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-500/10">
              <Activity className="size-4 text-emerald-500 dark:text-emerald-200" />
            </div>
          </div>
        </Card>

        {/* Total Tasks */}
        <Card className="max-sm:w-full dark:bg-linear-to-br dark:from-zinc-800/70 dark:to-zinc-900/50 rounded-lg p-6 transition duration-400">
          <div className="flex items-center justify-between gap-8 md:gap-22">
            <div>
              <Text
                as="p"
                variant="paragraph-small"
                className="text-gray-500 dark:text-zinc-400"
              >
                Total Tasks
              </Text>
              <Text as="p" variant="heading-medium" className="font-bold">
                {tasks?.length}
              </Text>
            </div>
            <div className="p-3 rounded-xl bg-purple-100 dark:bg-purple-500/10">
              <Shield className="size-4 text-purple-500 dark:text-purple-200" />
            </div>
          </div>
        </Card>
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
            <div className="hidden sm:block overflow-x-auto rounded-md border border-gray-200 dark:border-zinc-800 transition duration-400">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {filteredUsers?.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="flex items-center gap-3">
                        <img
                          src={user.user.image}
                          alt={user.user.name}
                          className="size-7 rounded-full bg-gray-200 dark:bg-zinc-800"
                        />
                        <Text
                          as="p"
                          variant="paragraph-small"
                          className="text-zinc-800 dark:text-white truncate"
                        >
                          {user.user?.name || 'Unknown User'}
                        </Text>
                      </TableCell>

                      <TableCell className='whitespace-nowrap text-sm text-gray-500 dark:text-zinc-400"'>
                        {user.user.email}
                      </TableCell>

                      <TableCell className="whitespace-nowrap">
                        <span
                          className={`px-2 py-1 text-xs rounded-md ${
                            user.role === 'ADMIN'
                              ? 'bg-purple-100 dark:bg-purple-500/20 text-purple-500 dark:text-purple-400'
                              : 'bg-gray-200 dark:bg-zinc-700 text-gray-700 dark:text-zinc-300'
                          }`}
                        >
                          {user.role || 'User'}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Mobile Cards */}
            <div className="sm:hidden space-y-3">
              {filteredUsers?.map((user) => (
                <div
                  key={user.id}
                  className="p-4 border border-gray-200 dark:border-zinc-800 rounded-md bg-white dark:bg-zinc-900"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <img
                      src={user.user.image}
                      alt={user.user.name}
                      className="size-9 rounded-full bg-gray-200 dark:bg-zinc-800"
                    />
                    <div>
                      <Text
                        as="p"
                        variant="paragraph-medium"
                        className="font-medium"
                      >
                        {user.user?.name || 'Unknown User'}
                      </Text>
                      <Text
                        as="p"
                        variant="paragraph-small"
                        className="text-gray-500 dark:text-zinc-400"
                      >
                        {user.user.email}
                      </Text>
                    </div>
                  </div>
                  <div>
                    <span
                      className={`px-2 py-1 text-xs rounded-md transition duration-400 ${
                        user.role === 'ADMIN'
                          ? 'bg-purple-100 dark:bg-purple-500/20 text-purple-500 dark:text-purple-400'
                          : 'bg-gray-200 dark:bg-zinc-700 text-gray-700 dark:text-zinc-300'
                      }`}
                    >
                      {user.role || 'User'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
