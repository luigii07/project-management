import type { User } from '../contexts/users/models/user'
import profile_img_a from '../assets/profile_img_a.svg'
import profile_img_o from '../assets/profile_img_o.svg'
import profile_img_j from '../assets/profile_img_j.svg'

export const mockUsers: User[] = [
  {
    id: 'user_1',
    name: 'Alex Smith',
    email: 'alexsmith@example.com',
    image: profile_img_a,
    createdAt: '2025-10-06T11:04:03.485Z',
    updatedAt: '2025-10-06T11:04:03.485Z',
  },
  {
    id: 'user_2',
    name: 'John Warrel',
    email: 'johnwarrel@example.com',
    image: profile_img_j,
    createdAt: '2025-10-09T13:20:24.360Z',
    updatedAt: '2025-10-09T13:20:24.360Z',
  },
  {
    id: 'user_3',
    name: 'Oliver Watts',
    email: 'oliverwatts@example.com',
    image: profile_img_o,
    createdAt: '2025-09-01T04:31:22.043Z',
    updatedAt: '2025-09-26T09:03:37.866Z',
  },
]

export function useUsersMock() {
  return {
    users: mockUsers,
    isLoadingUsers: false,
  }
}
