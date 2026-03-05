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
import { Button } from '../../../components/ui/button'
import {
  SelectContent,
  SelectItem,
  SelectRoot,
  SelectTrigger,
  SelectValue,
} from '../../../components/ui/select'
import { dummyUsers } from '../../../mock'
import { UserPlus } from 'lucide-react'

interface AddProjectMemberDialogProps {
  trigger: React.ReactNode
}

export function AddProjectMemberDialog({
  trigger,
}: AddProjectMemberDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent className="p-6">
        <DialogHeader>
          <DialogTitle>
            <UserPlus className="mr-2" /> Add Member to Project
          </DialogTitle>
          <DialogDescription>
            Adding to Project:{' '}
            <Text
              variant="paragraph-small"
              className="text-blue-600 dark:text-blue-400"
            >
              {/* {currentWorkspace?.name} */}
            </Text>
          </DialogDescription>
        </DialogHeader>

        <DialogBody className="py-4">
          <form className="space-y-4">
            <SelectRoot label="Email Address">
              <SelectTrigger>
                <SelectValue placeholder="Select a member" />
              </SelectTrigger>
              <SelectContent>
                {dummyUsers.map((user) => (
                  <SelectItem key={user.id} value={user.id}>
                    {user.email}
                  </SelectItem>
                ))}
              </SelectContent>
            </SelectRoot>
          </form>
        </DialogBody>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button>Create Project</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
