import express, { Router, Response } from 'express';
import { AppDataSource } from '../config/database';
import { Project } from '../models/Project';
import { ProjectMember } from '../models/ProjectMember';
import { AuthRequest } from '../middleware/auth';

const router: Router = express.Router();
const projectRepository = AppDataSource.getRepository(Project);
const memberRepository = AppDataSource.getRepository(ProjectMember);

router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const { name, description } = req.body;
    const project = projectRepository.create({
      name,
      description,
      ownerId: req.userId
    });
    await projectRepository.save(project);
    res.json({ success: true, data: project });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const projects = await projectRepository.find({
      where: { ownerId: req.userId },
      relations: ['tasks', 'members']
    });
    res.json({ success: true, data: projects });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const project = await projectRepository.findOne({
      where: { id: req.params.id },
      relations: ['tasks', 'members', 'members.user']
    });
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    res.json({ success: true, data: project });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.put('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const project = await projectRepository.findOne({ where: { id: req.params.id } });
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    Object.assign(project, req.body);
    await projectRepository.save(project);
    res.json({ success: true, data: project });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/:id/members', async (req: AuthRequest, res: Response) => {
  try {
    const { userId, role } = req.body;
    const member = memberRepository.create({
      projectId: req.params.id,
      userId,
      role
    });
    await memberRepository.save(member);
    res.json({ success: true, data: member });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;