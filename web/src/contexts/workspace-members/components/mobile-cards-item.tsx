import { Text } from '../../../components/ui/text'
import type { WorkspaceMember } from '../models/workspace-member'

interface MobileCardsItemProps {
  user: WorkspaceMember
}

export function MobileCardsItem({ user }: MobileCardsItemProps) {
  return (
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
          <Text as="p" variant="paragraph-medium" className="font-medium">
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
  )
}
