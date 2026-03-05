import type React from 'react'
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../../../components/ui/dialog'
import { Text } from '../../../components/ui/text'
import { useCurrentWorkspace } from '../../../stores/workspace-store'
import { Input } from '../../../components/ui/input'
import {
  SelectContent,
  SelectItem,
  SelectRoot,
  SelectTrigger,
  SelectValue,
} from '../../../components/ui/select'
import { Button } from '../../../components/ui/button'
import { UserPlus } from 'lucide-react'

interface InviteMemberDialogProps {
  trigger: React.ReactNode
}

export function InviteMemberDialog({ trigger }: InviteMemberDialogProps) {
  const { currentWorkspace } = useCurrentWorkspace()

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent className="p-6">
        <DialogHeader>
          <DialogTitle>
            <UserPlus className="size-5 text-zinc-900 dark:text-zinc-200 mr-2" />{' '}
            Invite Team Member
          </DialogTitle>
          <DialogDescription>
            Inviting to workspace:{' '}
            <Text
              variant="paragraph-small"
              className="text-blue-600 dark:text-blue-400"
            >
              {currentWorkspace?.name}
            </Text>
          </DialogDescription>
        </DialogHeader>

        <DialogBody className="py-4">
          <form className="space-y-4">
            <Input label="Email Address" placeholder="Enter email address" />

            <SelectRoot
              label="Select a status"
              onValueChange={(value) => console.log(value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="org:member">Member</SelectItem>
                <SelectItem value="org:admin">Admin</SelectItem>
              </SelectContent>
            </SelectRoot>
          </form>
        </DialogBody>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button>Send Invitation</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
