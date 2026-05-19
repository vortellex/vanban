import express, { Router, Response } from 'express';
import { AppDataSource } from '../config/database';
import { Comment } from '../models/Comment';
import { AuthRequest } from '../middleware/auth';

const router: Router = express.Router();
const commentRepository = AppDataSource.getRepository(Comment);

router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const { content, taskId } = req.body;
    const comment = commentRepository.create({
      content,
      taskId,
      authorId: req.userId
    });
    await commentRepository.save(comment);
    res.json({ success: true, data: comment });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/task/:taskId', async (req: AuthRequest, res: Response) => {
  try {
    const comments = await commentRepository.find({
      where: { taskId: req.params.taskId },
      relations: ['author']
    });
    res.json({ success: true, data: comments });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.put('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const comment = await commentRepository.findOne({ where: { id: req.params.id } });
    if (!comment || comment.authorId !== req.userId) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }
    Object.assign(comment, req.body);
    await commentRepository.save(comment);
    res.json({ success: true, data: comment });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.delete('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const comment = await commentRepository.findOne({ where: { id: req.params.id } });
    if (!comment || comment.authorId !== req.userId) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }
    await commentRepository.remove(comment);
    res.json({ success: true, message: 'Comment deleted' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;