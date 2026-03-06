export type TeamMember = 'Caiu' | 'Cleo' | 'Shree';

export interface Task {
  id: string;
  content: string;
  assignee: TeamMember;
  status: 'Backlog' | 'Todo' | 'In Progress' | 'Done';
}
