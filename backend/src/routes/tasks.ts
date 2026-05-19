import express, { Router, Response } from 'express';
import { AppDataSource } from '../config/database';
import { Task } from '../models/Task';
import { AuthRequest } from '../middleware/auth';

const router: Router = express.Router();
const taskRepository = AppDataSource.getRepository(Task);

router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, projectId, priority } = req.body;
    const task = taskRepository.create({
      title,
      description,
      projectId,
      priority: priority || 'medium'
    });
    await taskRepository.save(task);
    res.json({ success: true, data: task });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/project/:projectId', async (req: AuthRequest, res: Response) => {
  try {
    const tasks = await taskRepository.find({
      where: { projectId: req.params.projectId },
      relations: ['assignee', 'comments']
    });
    res.json({ success: true, data: tasks });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.put('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const task = await taskRepository.findOne({ where: { id: req.params.id } });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    Object.assign(task, req.body);
    await taskRepository.save(task);
    res.json({ success: true, data: task });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.patch('/:id/assign', async (req: AuthRequest, res: Response) => {
  try {
    const { assigneeId } = req.body;
    const task = await taskRepository.findOne({ where: { id: req.params.id } });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    task.assigneeId = assigneeId;
    await taskRepository.save(task);
    res.json({ success: true, data: task });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;