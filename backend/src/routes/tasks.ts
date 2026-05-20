import express, { Router, Response } from 'express';
import { AppDataSource } from '../config/database';
import { Task } from '../models/Task';
import { Project } from '../models/Project';
import { ProjectMember } from '../models/ProjectMember';
import { AuthRequest } from '../middleware/auth';
import { notifyProject } from '../websocket/io';

const router: Router = express.Router();

const taskRepo = () => AppDataSource.getRepository(Task);

async function canAccessProject(projectId: string, userId: string) {
  const project = await AppDataSource.getRepository(Project).findOne({
    where: { id: projectId },
    relations: ['members'],
  });
  if (!project) return false;
  if (project.ownerId === userId) return true;
  return project.members?.some((m) => m.userId === userId) ?? false;
}

router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, projectId, priority, status } = req.body;

    if (!(await canAccessProject(projectId, req.userId!))) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const task = taskRepo().create({
      title,
      description,
      projectId,
      priority: priority || 'medium',
      status: status || 'todo',
    });
    await taskRepo().save(task);

    const full = await taskRepo().findOne({
      where: { id: task.id },
      relations: ['assignee'],
    });

    notifyProject(projectId, 'task-created', { projectId, task: full });
    res.json({ success: true, data: full });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/project/:projectId', async (req: AuthRequest, res: Response) => {
  try {
    if (!(await canAccessProject(req.params.projectId, req.userId!))) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const tasks = await taskRepo().find({
      where: { projectId: req.params.projectId },
      relations: ['assignee', 'comments', 'comments.author'],
    });
    res.json({ success: true, data: tasks });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.put('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const task = await taskRepo().findOne({ where: { id: req.params.id } });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    if (!(await canAccessProject(task.projectId, req.userId!))) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    Object.assign(task, req.body);
    await taskRepo().save(task);

    const full = await taskRepo().findOne({
      where: { id: task.id },
      relations: ['assignee'],
    });

    notifyProject(task.projectId, 'task-updated', { projectId: task.projectId, task: full });
    res.json({ success: true, data: full });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.patch('/:id/assign', async (req: AuthRequest, res: Response) => {
  try {
    const { assigneeId } = req.body;
    const task = await taskRepo().findOne({ where: { id: req.params.id } });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    if (!(await canAccessProject(task.projectId, req.userId!))) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    if (assigneeId) {
      const member = await AppDataSource.getRepository(ProjectMember).findOne({
        where: { projectId: task.projectId, userId: assigneeId },
      });
      const project = await AppDataSource.getRepository(Project).findOne({ where: { id: task.projectId } });
      const isOwner = project?.ownerId === assigneeId;
      if (!member && !isOwner) {
        return res.status(400).json({ success: false, message: 'Assignee must be a project member' });
      }
    }

    task.assigneeId = assigneeId || null;
    await taskRepo().save(task);

    const full = await taskRepo().findOne({
      where: { id: task.id },
      relations: ['assignee'],
    });

    notifyProject(task.projectId, 'task-updated', { projectId: task.projectId, task: full });
    res.json({ success: true, data: full });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
