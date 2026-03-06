import { MessageCircle } from 'lucide-react'
import { format } from 'date-fns'

import { Text } from '../../../components/ui/text'
import { Textarea } from '../../../components/ui/textarea'
import { Button } from '../../../components/ui/button'
import Skeleton from '../../../components/ui/skeleton'

import type { Comment } from '../models/comment'
import type { User } from '../../users/models/user'

interface CommentsChatboxProps {
  comments: Comment[]
  isLoadingComments: boolean
  currentUser?: User
}

export function CommentsChatbox({
  comments,
  isLoadingComments,
  currentUser,
}: CommentsChatboxProps) {
  const hasComments = comments && comments.length > 0

  return (
    <div className="p-5 rounded-md border border-gray-300 dark:border-zinc-800 flex flex-col lg:h-[80vh]">
      <Text
        as="h2"
        variant="heading-small"
        className="flex items-center gap-2 mb-4"
      >
        <MessageCircle className="size-5" /> Task Discussion ({comments.length})
      </Text>

      <div className="flex-1 md:overflow-y-scroll scrollbar-none">
        {isLoadingComments && (
          <div className="flex flex-col gap-4 mb-6 mr-2">
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton
                key={`comment-skeleton-${index}`}
                className={`h-16 w-4/5 ${index % 2 === 0 ? 'ml-auto' : ''}`}
              />
            ))}
          </div>
        )}

        {!isLoadingComments && hasComments && (
          <div className="flex flex-col gap-4 mb-6 mr-2">
            {comments.map((comment) => (
              <div
                key={comment.id}
                className={`sm:max-w-4/5 dark:bg-linear-to-br dark:from-zinc-800 dark:to-zinc-900 border border-gray-300 dark:border-zinc-700 p-3 rounded-md ${
                  comment.user?.id === currentUser?.id ? 'ml-auto' : 'mr-auto'
                }`}
              >
                <div className="flex items-center gap-2 mb-1 text-sm text-gray-500 dark:text-zinc-400">
                  <img
                    src={comment.user?.image}
                    alt="avatar"
                    className="size-5 rounded-full"
                  />
                  <Text variant="paragraph-medium" className="font-medium">
                    {comment.user?.name}
                  </Text>
                  <Text className="text-xs text-gray-400 dark:text-zinc-600">
                    • {format(comment.createdAt, 'dd MMM yyyy, HH:mm')}
                  </Text>
                </div>
                <Text as="p" variant="paragraph-small">
                  {comment.content}
                </Text>
              </div>
            ))}
          </div>
        )}

        {!isLoadingComments && !hasComments && (
          <Text
            as="p"
            variant="paragraph-small"
            className="text-gray-600 dark:text-zinc-500 mb-4"
          >
            No comments yet. Be the first!
          </Text>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-end gap-3">
        <Textarea className="w-full" placeholder="Write a comment..." />
        <Button>Post</Button>
      </div>
    </div>
  )
}
