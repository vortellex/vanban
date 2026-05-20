import express, { Router, Response } from 'express';
import { AppDataSource } from '../config/database';
import { Project } from '../models/Project';
import { ProjectMember } from '../models/ProjectMember';
import { AuthRequest } from '../middleware/auth';
import { notifyProject } from '../websocket/io';

const router: Router = express.Router();

const projectRepo = () => AppDataSource.getRepository(Project);
const memberRepo = () => AppDataSource.getRepository(ProjectMember);

async function getAccessibleProject(projectId: string, userId: string) {
  const project = await projectRepo().findOne({
    where: { id: projectId },
    relations: ['tasks', 'tasks.assignee', 'members', 'members.user'],
  });
  if (!project) return null;

  const isOwner = project.ownerId === userId;
  const isMember = project.members?.some((m) => m.userId === userId);
  return isOwner || isMember ? project : null;
}

router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const { name, description } = req.body;
    const project = projectRepo().create({
      name,
      description,
      ownerId: req.userId!,
    });
    await projectRepo().save(project);

    const ownerMember = memberRepo().create({
      projectId: project.id,
      userId: req.userId!,
      role: 'admin',
    });
    await memberRepo().save(ownerMember);

    const full = await projectRepo().findOne({
      where: { id: project.id },
      relations: ['tasks', 'members', 'members.user'],
    });

    res.json({ success: true, data: full });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;

    const owned = await projectRepo().find({
      where: { ownerId: userId },
      relations: ['tasks', 'members', 'members.user'],
    });

    const memberships = await memberRepo().find({
      where: { userId },
      relations: ['project', 'project.tasks', 'project.members', 'project.members.user'],
    });

    const shared = memberships
      .map((m) => m.project)
      .filter((p) => p && p.ownerId !== userId);

    const byId = new Map<string, Project>();
    [...owned, ...shared].forEach((p) => byId.set(p.id, p));

    res.json({ success: true, data: Array.from(byId.values()) });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const project = await getAccessibleProject(req.params.id, req.userId!);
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
    const project = await getAccessibleProject(req.params.id, req.userId!);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    Object.assign(project, req.body);
    await projectRepo().save(project);
    notifyProject(project.id, 'project-updated', { projectId: project.id });
    res.json({ success: true, data: project });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/:id/members', async (req: AuthRequest, res: Response) => {
  try {
    const project = await getAccessibleProject(req.params.id, req.userId!);
    if (!project || project.ownerId !== req.userId) {
      return res.status(403).json({ success: false, message: 'Only the project owner can add members' });
    }

    const { userId, role } = req.body;
    const existing = await memberRepo().findOne({ where: { projectId: project.id, userId } });
    if (existing) {
      return res.status(400).json({ success: false, message: 'User is already a member' });
    }

    const member = memberRepo().create({
      projectId: project.id,
      userId,
      role: role || 'member',
    });
    await memberRepo().save(member);

    const withUser = await memberRepo().findOne({
      where: { id: member.id },
      relations: ['user'],
    });

    notifyProject(project.id, 'member-added', { projectId: project.id, member: withUser });
    res.json({ success: true, data: withUser });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
