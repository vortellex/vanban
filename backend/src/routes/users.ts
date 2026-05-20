import express, { Router, Response } from 'express';
import { AppDataSource } from '../config/database';
import { User } from '../models/User';
import { AuthRequest } from '../middleware/auth';

const router: Router = express.Router();

router.get('/search', async (req: AuthRequest, res: Response) => {
  try {
    const email = (req.query.email as string)?.trim();
    if (!email) {
      return res.status(400).json({ success: false, message: 'Email query is required' });
    }

    const user = await AppDataSource.getRepository(User).findOne({
      where: { email },
      select: ['id', 'email', 'username'],
    });

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, data: user });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
