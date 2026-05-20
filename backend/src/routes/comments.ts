import express, { Router, Response } from 'express';
import { AppDataSource } from '../config/database';
import { Comment } from '../models/Comment';
import { Task } from '../models/Task';
import { Project } from '../models/Project';
import { AuthRequest } from '../middleware/auth';
import { notifyProject } from '../websocket/io';

const router: Router = express.Router();

const commentRepo = () => AppDataSource.getRepository(Comment);

async function canAccessTask(taskId: string, userId: string) {
  const task = await AppDataSource.getRepository(Task).findOne({ where: { id: taskId } });
  if (!task) return null;

  const project = await AppDataSource.getRepository(Project).findOne({
    where: { id: task.projectId },
    relations: ['members'],
  });
  if (!project) return null;

  const allowed =
    project.ownerId === userId || project.members?.some((m) => m.userId === userId);
  return allowed ? task : null;
}

router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const { content, taskId } = req.body;
    const task = await canAccessTask(taskId, req.userId!);
    if (!task) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const comment = commentRepo().create({
      content,
      taskId,
      authorId: req.userId!,
    });
    await commentRepo().save(comment);

    const full = await commentRepo().findOne({
      where: { id: comment.id },
      relations: ['author'],
    });

    notifyProject(task.projectId, 'comment-added', {
      projectId: task.projectId,
      taskId,
      comment: full,
    });

    res.json({ success: true, data: full });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/task/:taskId', async (req: AuthRequest, res: Response) => {
  try {
    const task = await canAccessTask(req.params.taskId, req.userId!);
    if (!task) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const comments = await commentRepo().find({
      where: { taskId: req.params.taskId },
      relations: ['author'],
      order: { createdAt: 'ASC' },
    });
    res.json({ success: true, data: comments });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.put('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const comment = await commentRepo().findOne({ where: { id: req.params.id } });
    if (!comment || comment.authorId !== req.userId) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }
    Object.assign(comment, req.body);
    await commentRepo().save(comment);

    const task = await AppDataSource.getRepository(Task).findOne({ where: { id: comment.taskId } });
    if (task) {
      notifyProject(task.projectId, 'comment-added', { projectId: task.projectId, taskId: task.id });
    }

    res.json({ success: true, data: comment });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.delete('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const comment = await commentRepo().findOne({ where: { id: req.params.id } });
    if (!comment || comment.authorId !== req.userId) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }

    const task = await AppDataSource.getRepository(Task).findOne({ where: { id: comment.taskId } });
    await commentRepo().remove(comment);

    if (task) {
      notifyProject(task.projectId, 'comment-added', { projectId: task.projectId, taskId: task.id });
    }

    res.json({ success: true, message: 'Comment deleted' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
