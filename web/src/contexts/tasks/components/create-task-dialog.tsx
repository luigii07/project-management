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
import { Textarea } from '../../../components/ui/textarea'
import {
  SelectContent,
  SelectItem,
  SelectRoot,
  SelectTrigger,
} from '../../../components/ui/select'
import { SelectValue } from '@radix-ui/react-select'
import { DatePicker } from '../../../components/ui/date-picker'
import { dummyUsers } from '../../../mock'
import { Button } from '../../../components/ui/button'

interface CreateTaskDialogProps {
  trigger: React.ReactNode
}

export function CreateTaskDialog({ trigger }: CreateTaskDialogProps) {
  const { currentWorkspace } = useCurrentWorkspace()

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent className="p-6">
        <DialogHeader>
          <DialogTitle>Create New Task</DialogTitle>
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
            <Input label="Title" placeholder="Enter task title" />

            <Textarea label="Description" placeholder="Describe the task" />

            <div className="grid grid-cols-2 gap-4">
              <SelectRoot
                label="Type"
                onValueChange={(value) => console.log(value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="BUG">Bug</SelectItem>
                  <SelectItem value="FEATURE">Feature</SelectItem>
                  <SelectItem value="TASK">Task</SelectItem>
                  <SelectItem value="IMPROVEMENT">Improvement</SelectItem>
                  <SelectItem value="OTHER">Other</SelectItem>
                </SelectContent>
              </SelectRoot>

              <SelectRoot
                label="Priority"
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
              <SelectRoot label="Assignee">
                <SelectTrigger>
                  <SelectValue placeholder="Select a assignee" />
                </SelectTrigger>
                <SelectContent>
                  {dummyUsers.map((user) => (
                    <SelectItem key={user.id} value={user.id}>
                      {user.email}
                    </SelectItem>
                  ))}
                </SelectContent>
              </SelectRoot>

              <SelectRoot
                label="Priority"
                onValueChange={(value) => console.log(value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="TODO">To Do</SelectItem>
                  <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                  <SelectItem value="DONE">Done</SelectItem>
                </SelectContent>
              </SelectRoot>
            </div>
            <DatePicker label="Due Date" />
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
