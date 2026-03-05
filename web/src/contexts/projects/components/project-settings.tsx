import { Plus, Save } from 'lucide-react'
import { Button } from '../../../components/ui/button'
import { DatePicker } from '../../../components/ui/date-picker'
import { Input } from '../../../components/ui/input'
import {
  SelectContent,
  SelectItem,
  SelectRoot,
  SelectTrigger,
  SelectValue,
} from '../../../components/ui/select'
import { Text } from '../../../components/ui/text'
import { Textarea } from '../../../components/ui/textarea'
import { AddProjectMemberDialog } from '../../workspaces/components/add-project-member-dialog'
import { ButtonIcon } from '../../../components/ui/button-icon'
import { useCurrentWorkspace } from '../../../stores/workspace-store'

export function ProjectSettings() {
  const { currentWorkspace } = useCurrentWorkspace()

  const project = currentWorkspace?.projects[0]

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* Project Details */}
      <div className="rounded-lg border p-6 not-dark:bg-white dark:bg-linear-to-br dark:from-zinc-800/70 dark:to-zinc-900/50 border-zinc-300 dark:border-zinc-800">
        <Text as="h2" className="text-lg font-medium mb-4">
          Project Details
        </Text>

        <form className="space-y-4">
          <Input label="Project Name" />

          <Textarea label="Description" />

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

          <div className="space-y-2">
            <label className="{labelClasses}">Progress: %</label>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              defaultValue={5}
              // onChange={(e) =>
              //   setFormData({ ...formData, progress: Number(e.target.value) })
              // }
              className="w-full accent-blue-500 dark:accent-blue-400"
            />
          </div>

          <Button icon={Save} className="ml-auto">
            Save Changes
          </Button>
        </form>
      </div>

      {/* Team Members */}
      <div className="space-y-6">
        <div className="rounded-lg border p-6 not-dark:bg-white dark:bg-linear-to-br dark:from-zinc-800/70 dark:to-zinc-900/50 border-zinc-300 dark:border-zinc-800">
          <div className="flex items-center justify-between gap-4">
            <Text as="h2" className="text-lg font-medium mb-4">
              Team Members{' '}
              <Text
                variant="paragraph-small"
                className="text-zinc-600 dark:text-zinc-400"
              >
                ({project?.members.length})
              </Text>
            </Text>
            <AddProjectMemberDialog
              trigger={<ButtonIcon variant="outline" icon={Plus} />}
            />
          </div>

          {/* Member List */}
          {project?.members && project?.members.length > 0 && (
            <div className="space-y-2 mt-2 max-h-32 overflow-y-auto">
              {project.members.map((member, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between px-3 py-2 rounded dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-300"
                >
                  <span> {member?.user?.email || 'Unknown'} </span>
                  {project.team_lead === member.user.id && (
                    <span className="px-2 py-0.5 rounded-xs ring ring-zinc-200 dark:ring-zinc-600">
                      Team Lead
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
