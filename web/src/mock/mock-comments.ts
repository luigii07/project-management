import type { Comment } from '../contexts/comments/models/comment'
import { mockUsers } from './mock-users'

export const mockComments: Comment[] = [
  {
    id: 'cmt_001',
    content:
      'Figma file já está compartilhado com o time. Vou começar pelo layout da sidebar.',
    userId: 'user_1',
    taskId: '24ca6d74-7d32-41db-a257-906a90bca8f4',
    createdAt: '2025-10-14T09:15:00.000Z',
    user: mockUsers[0],
  },
  {
    id: 'cmt_002',
    content:
      'Lembrar de seguir o design system já definido. Paleta de cores está no Notion.',
    userId: 'user_3',
    taskId: '24ca6d74-7d32-41db-a257-906a90bca8f4',
    createdAt: '2025-10-14T10:42:00.000Z',
    user: mockUsers[2],
  },
  {
    id: 'cmt_003',
    content:
      'Primeira versão do wireframe pronta. Aguardando feedback antes de partir para o hi-fi.',
    userId: 'user_1',
    taskId: '24ca6d74-7d32-41db-a257-906a90bca8f4',
    createdAt: '2025-10-15T14:30:00.000Z',
    user: mockUsers[0],
  },
  {
    id: 'cmt_004',
    content: 'Credenciais do SendGrid estão no Vault. Alguém já tem acesso?',
    userId: 'user_2',
    taskId: '9dbd5f04-5a29-4232-9e8c-a1d8e4c566df',
    createdAt: '2025-10-16T08:00:00.000Z',
    user: mockUsers[1],
  },
  {
    id: 'cmt_005',
    content:
      'Sim, vou te adicionar agora. Já temos um wrapper de email no projeto anterior que podemos reutilizar.',
    userId: 'user_3',
    taskId: '9dbd5f04-5a29-4232-9e8c-a1d8e4c566df',
    createdAt: '2025-10-16T08:25:00.000Z',
    user: mockUsers[2],
  },
  {
    id: 'cmt_006',
    content:
      'Reproduzi o bug: acontece sempre que o CSV tem emails com capitalização diferente (ex: Alice@mail.com vs alice@mail.com).',
    userId: 'user_1',
    taskId: '0e6798ad-8a1d-4bca-b0cd-8199491dbf03',
    createdAt: '2025-10-14T11:00:00.000Z',
    user: mockUsers[0],
  },
  {
    id: 'cmt_007',
    content:
      'Boa identificação. A correção deve ser normalizar o email para lowercase antes de checar duplicatas no import.',
    userId: 'user_2',
    taskId: '0e6798ad-8a1d-4bca-b0cd-8199491dbf03',
    createdAt: '2025-10-14T11:50:00.000Z',
    user: mockUsers[1],
  },
  {
    id: 'cmt_008',
    content:
      'Precisamos também adicionar um índice único no banco para prevenir isso a nível de DB.',
    userId: 'user_3',
    taskId: '0e6798ad-8a1d-4bca-b0cd-8199491dbf03',
    createdAt: '2025-10-14T13:10:00.000Z',
    user: mockUsers[2],
  },
  {
    id: 'cmt_009',
    content:
      'Mapeei os perfis: Admin, Manager e Viewer. Vou subir o diagrama de permissões para revisão.',
    userId: 'user_2',
    taskId: '7989b4cc-1234-4816-a1d9-cc86cd09596a',
    createdAt: '2025-10-17T09:00:00.000Z',
    user: mockUsers[1],
  },
  {
    id: 'cmt_010',
    content:
      'Confirmar se o Viewer pode exportar dados. O cliente não foi claro sobre isso na reunião.',
    userId: 'user_3',
    taskId: '7989b4cc-1234-4816-a1d9-cc86cd09596a',
    createdAt: '2025-10-17T09:45:00.000Z',
    user: mockUsers[2],
  },
  {
    id: 'cmt_011',
    content:
      'Apresentei 3 conceitos ao cliente ontem. Eles preferiram o minimalista com a tipografia em sans-serif.',
    userId: 'user_2',
    taskId: 'a51bd102-6789-4e60-81ba-57768c63b7db',
    createdAt: '2025-10-20T10:00:00.000Z',
    user: mockUsers[1],
  },
  {
    id: 'cmt_012',
    content:
      'Ótimo! Pode avançar para a versão colorida então. Lembra de entregar nos formatos SVG e PNG.',
    userId: 'user_3',
    taskId: 'a51bd102-6789-4e60-81ba-57768c63b7db',
    createdAt: '2025-10-20T10:30:00.000Z',
    user: mockUsers[2],
  },
  {
    id: 'cmt_013',
    content:
      'Escolhi Inter para corpo e Sora para headings. Combinam bem com o novo logo.',
    userId: 'user_1',
    taskId: 'c7cafc09-5138-4918-9277-5ab94b520410',
    createdAt: '2025-10-21T08:20:00.000Z',
    user: mockUsers[0],
  },
]

export function useCommentsMock(taskId: string) {
  const comments = mockComments.filter((comment) => comment.taskId === taskId)

  return {
    comments,
    isLoadingComments: false,
  }
}
