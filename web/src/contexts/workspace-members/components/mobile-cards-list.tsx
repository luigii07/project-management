import Skeleton from '../../../components/ui/skeleton'
import type { WorkspaceMember } from '../models/workspace-member'
import { MobileCardsItem } from './mobile-cards-item'

interface MobileCardsListProps {
  users: WorkspaceMember[]
  isLoadingUsers: boolean
}

export function MobileCardsList({
  users,
  isLoadingUsers,
}: MobileCardsListProps) {
  return (
    <div className="sm:hidden space-y-3">
      {!isLoadingUsers &&
        users.length > 0 &&
        users.map((user) => <MobileCardsItem key={user.id} user={user} />)}

      {!isLoadingUsers && (
        <div className="p-4 border border-gray-200 dark:border-zinc-800 rounded-md bg-white dark:bg-zinc-900">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Skeleton className="size-9" rounded="full" />

              <div className="space-y-2">
                <Skeleton className="w-32 h-4.5" />
                <Skeleton className="w-48 h-3.5" />
              </div>
            </div>

            <Skeleton className="w-16 h-6" />
          </div>
        </div>
      )}
    </div>
  )
}
