export type UserRole = 'TEAM_LEAD' | 'SCRIPT_WRITER' | 'CAMERAMAN' | 'EDITOR';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export type TaskStage = 'BACKLOG' | 'SCRIPTING' | 'FILMING' | 'EDITING' | 'REVIEW' | 'PUBLISHED';

export interface Project {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  deadline: string; // ISO string
  status: 'ACTIVE' | 'ON_HOLD' | 'COMPLETED' | 'CANCELLED';
  createdAt: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  productionNotes?: string;
  stage: TaskStage;
  priority: Priority;
  deadline: string;
  assignedWriterId?: string;
  assignedCameramanId?: string;
  assignedEditorId?: string;
  assetLinks: AssetLink[];
  revisionFlag: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AssetLink {
  id: string;
  taskId: string;
  title: string;
  url: string;
  type: 'GOOGLE_DRIVE' | 'FRAME_IO' | 'SCRIPT' | 'FINAL_RENDER' | 'OTHER';
}

export interface Comment {
  id: string;
  taskId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  message: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  read: boolean;
  createdAt: string;
  type: 'ASSIGNMENT' | 'STAGE_CHANGE' | 'DEADLINE' | 'REVISION';
  taskId?: string;
}
