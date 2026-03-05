import React from 'react'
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
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Textarea } from '../../../components/ui/textarea'
import {
  SelectContent,
  SelectItem,
  SelectRoot,
  SelectTrigger,
  SelectValue,
} from '../../../components/ui/select'
import { DatePicker } from '../../../components/ui/date-picker'
import { dummyUsers } from '../../../mock'
import { XIcon } from 'lucide-react'
import { useCurrentWorkspace } from '../../../stores/workspace-store'
import { Text } from '../../../components/ui/text'

interface CreateProjectDialogProps {
  trigger: React.ReactNode
}

export function CreateProjectDialog({ trigger }: CreateProjectDialogProps) {
  const { currentWorkspace } = useCurrentWorkspace()

  const [selectedMembers, setSelectedMembers] = React.useState<string[]>([])

  function handleSelectMember(id: string) {
    const selectedMembersSet = new Set(selectedMembers)

    if (selectedMembersSet.has(id)) {
      selectedMembersSet.delete(id)
    } else {
      selectedMembersSet.add(id)
    }

    setSelectedMembers(Array.from(selectedMembersSet))
  }

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent className="p-6">
        <DialogHeader>
          <DialogTitle>Create New Project</DialogTitle>
          <DialogDescription>
            In workspace:{' '}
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
            <Input label="Name" placeholder="Enter project name" />

            <Textarea label="Description" placeholder="Describe your project" />

            <div className="grid grid-cols-2 gap-4">
              <SelectRoot
                label="Select a status"
                onValueChange={(value) => console.log(value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PLANNING">Planning</SelectItem>
                  <SelectItem value="ACTIVE">Active</SelectItem>
                  <SelectItem value="COMPLETED">Completed</SelectItem>
                  <SelectItem value="ON_HOLD">On Hold</SelectItem>
                  <SelectItem value="CANCELLED">Cancelled</SelectItem>
                </SelectContent>
              </SelectRoot>

              <SelectRoot
                label="Select a priority"
                onValueChange={(value) => console.log(value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="LOW">Low</SelectItem>
                  <SelectItem value="MEDIUM">Medium</SelectItem>
                  <SelectItem value="HIGH">High</SelectItem>
                </SelectContent>
              </SelectRoot>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <DatePicker label="Start Date" />

              <DatePicker label="End Date" />
            </div>

            <SelectRoot label="Select project lead">
              <SelectTrigger>
                <SelectValue placeholder="Select project lead" />
              </SelectTrigger>
              <SelectContent>
                {dummyUsers.map((user) => (
                  <SelectItem key={user.id} value={user.id}>
                    {user.email}
                  </SelectItem>
                ))}
              </SelectContent>
            </SelectRoot>

            <div className="flex flex-col">
              <SelectRoot
                label="Select team members"
                onValueChange={(value) => handleSelectMember(value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select team members" />
                </SelectTrigger>
                <SelectContent>
                  {dummyUsers.map((user) => (
                    <SelectItem key={user.id} value={user.id}>
                      {user.email}
                    </SelectItem>
                  ))}
                </SelectContent>
              </SelectRoot>

              <div className="flex flex-wrap gap-2 mt-2">
                {dummyUsers
                  .filter((user) => selectedMembers.includes(user.id))
                  .map((user) => (
                    <div
                      key={user.email}
                      className="flex items-center gap-1 bg-blue-200/50 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400 px-2 py-1 rounded-md text-sm"
                    >
                      {user.email}
                      <button
                        type="button"
                        onClick={() => handleSelectMember(user.id)}
                        className="ml-1 hover:bg-blue-300/30 dark:hover:bg-blue-500/30 rounded"
                      >
                        <XIcon className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
              </div>
            </div>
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
