import bcrypt from 'bcryptjs';
import { AppDataSource } from './config/database';
import { User } from './models/User';
import { Project } from './models/Project';
import { Task } from './models/Task';
import { ProjectMember } from './models/ProjectMember';
import { Comment } from './models/Comment';

async function seed() {
  await AppDataSource.initialize();
  console.log('✅ Database connected');

  const userRepository = AppDataSource.getRepository(User);
  const projectRepository = AppDataSource.getRepository(Project);
  const taskRepository = AppDataSource.getRepository(Task);
  const projectMemberRepository = AppDataSource.getRepository(ProjectMember);
  const commentRepository = AppDataSource.getRepository(Comment);

  // Clear existing data
  await commentRepository.clear();
  await taskRepository.clear();
  await projectMemberRepository.clear();
  await projectRepository.clear();
  await userRepository.clear();

  console.log('🗑️ Cleared existing data');

  // Create demo user
  const hashedPassword = await bcrypt.hash('Demo@123456', 10);
  const demoUser = userRepository.create({
    email: 'demovanban@gmail.com',
    username: 'DemoUser',
    password: hashedPassword,
  });
  await userRepository.save(demoUser);
  console.log('✅ Created demo user: demovanban@gmail.com');

  // Create additional team members
  const teamMember1 = userRepository.create({
    email: 'sarah.johnson@company.com',
    username: 'Sarah Johnson',
    password: await bcrypt.hash('password123', 10),
  });
  await userRepository.save(teamMember1);

  const teamMember2 = userRepository.create({
    email: 'mike.chen@company.com',
    username: 'Mike Chen',
    password: await bcrypt.hash('password123', 10),
  });
  await userRepository.save(teamMember2);

  const teamMember3 = userRepository.create({
    email: 'emma.wilson@company.com',
    username: 'Emma Wilson',
    password: await bcrypt.hash('password123', 10),
  });
  await userRepository.save(teamMember3);

  console.log('✅ Created team members');

  // Create projects
  const project1 = projectRepository.create({
    name: 'Website Redesign',
    description: 'Complete overhaul of the company website with modern design and improved UX',
    status: 'active',
    owner: demoUser,
    ownerId: demoUser.id,
  });
  await projectRepository.save(project1);

  const project2 = projectRepository.create({
    name: 'Mobile App Development',
    description: 'Native mobile application for iOS and Android platforms',
    status: 'active',
    owner: demoUser,
    ownerId: demoUser.id,
  });
  await projectRepository.save(project2);

  const project3 = projectRepository.create({
    name: 'Marketing Campaign Q4',
    description: 'Q4 marketing strategy and campaign execution',
    status: 'active',
    owner: demoUser,
    ownerId: demoUser.id,
  });
  await projectRepository.save(project3);

  console.log('✅ Created projects');

  // Add team members to projects
  const member1 = projectMemberRepository.create({
    projectId: project1.id,
    userId: teamMember1.id,
    role: 'member',
  });
  await projectMemberRepository.save(member1);

  const member2 = projectMemberRepository.create({
    projectId: project1.id,
    userId: teamMember2.id,
    role: 'member',
  });
  await projectMemberRepository.save(member2);

  const member3 = projectMemberRepository.create({
    projectId: project2.id,
    userId: teamMember1.id,
    role: 'member',
  });
  await projectMemberRepository.save(member3);

  const member4 = projectMemberRepository.create({
    projectId: project3.id,
    userId: teamMember3.id,
    role: 'member',
  });
  await projectMemberRepository.save(member4);

  console.log('✅ Added team members to projects');

  // Create tasks for Website Redesign project
  const now = new Date();
  const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const nextMonth = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
  const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);

  const tasks1 = [
    {
      title: 'Design homepage mockups',
      description: 'Create 3 different homepage design concepts for stakeholder review',
      status: 'done' as const,
      priority: 'high' as const,
      dueDate: yesterday,
      assigneeId: teamMember2.id,
    },
    {
      title: 'Implement responsive navigation',
      description: 'Build mobile-first navigation component with hamburger menu',
      status: 'in-progress' as const,
      priority: 'high' as const,
      dueDate: nextWeek,
      assigneeId: teamMember1.id,
    },
    {
      title: 'Set up CI/CD pipeline',
      description: 'Configure automated testing and deployment workflow',
      status: 'in-review' as const,
      priority: 'medium' as const,
      dueDate: nextWeek,
      assigneeId: demoUser.id,
    },
    {
      title: 'Write API documentation',
      description: 'Document all REST endpoints with examples',
      status: 'todo' as const,
      priority: 'low' as const,
      dueDate: nextMonth,
      assigneeId: demoUser.id,
    },
    {
      title: 'Optimize images for web',
      description: 'Compress and format all images for better performance',
      status: 'todo' as const,
      priority: 'medium' as const,
      dueDate: nextWeek,
      assigneeId: teamMember2.id,
    },
    {
      title: 'Implement search functionality',
      description: 'Add full-text search with filters',
      status: 'todo' as const,
      priority: 'high' as const,
      dueDate: nextWeek,
      assigneeId: teamMember1.id,
    },
  ];

  for (const taskData of tasks1) {
    const task = taskRepository.create({
      ...taskData,
      projectId: project1.id,
    });
    await taskRepository.save(task);
  }

  // Create tasks for Mobile App project
  const tasks2 = [
    {
      title: 'Design app wireframes',
      description: 'Create low-fidelity wireframes for all screens',
      status: 'done' as const,
      priority: 'high' as const,
      dueDate: yesterday,
      assigneeId: teamMember2.id,
    },
    {
      title: 'Build login screen',
      description: 'Implement authentication flow with social login options',
      status: 'in-progress' as const,
      priority: 'high' as const,
      dueDate: nextWeek,
      assigneeId: teamMember1.id,
    },
    {
      title: 'Integrate push notifications',
      description: 'Set up Firebase Cloud Messaging',
      status: 'todo' as const,
      priority: 'medium' as const,
      dueDate: nextMonth,
      assigneeId: demoUser.id,
    },
    {
      title: 'Offline mode support',
      description: 'Implement local storage and sync when online',
      status: 'todo' as const,
      priority: 'medium' as const,
      dueDate: nextMonth,
      assigneeId: teamMember1.id,
    },
  ];

  for (const taskData of tasks2) {
    const task = taskRepository.create({
      ...taskData,
      projectId: project2.id,
    });
    await taskRepository.save(task);
  }

  // Create tasks for Marketing Campaign
  const tasks3 = [
    {
      title: 'Create social media content calendar',
      description: 'Plan posts for November and December',
      status: 'in-progress' as const,
      priority: 'high' as const,
      dueDate: nextWeek,
      assigneeId: teamMember3.id,
    },
    {
      title: 'Design email templates',
      description: 'Create 5 email templates for holiday campaign',
      status: 'todo' as const,
      priority: 'high' as const,
      dueDate: nextWeek,
      assigneeId: teamMember2.id,
    },
    {
      title: 'Set up analytics tracking',
      description: 'Configure GA4 and conversion tracking',
      status: 'done' as const,
      priority: 'medium' as const,
      dueDate: yesterday,
      assigneeId: demoUser.id,
    },
    {
      title: 'Coordinate with influencers',
      description: 'Reach out to 10 potential brand partners',
      status: 'todo' as const,
      priority: 'medium' as const,
      dueDate: nextMonth,
      assigneeId: teamMember3.id,
    },
  ];

  for (const taskData of tasks3) {
    const task = taskRepository.create({
      ...taskData,
      projectId: project3.id,
    });
    await taskRepository.save(task);
  }

  console.log('✅ Created tasks');

  // Add some comments to tasks
  const allTasks = await taskRepository.find();
  const tasksWithComments = allTasks.slice(0, 5);

  for (const task of tasksWithComments) {
    const comment1 = commentRepository.create({
      taskId: task.id,
      authorId: task.assigneeId || demoUser.id,
    });
    (comment1 as any).content = 'Working on this, should be done by Friday';
    await commentRepository.save(comment1);

    const comment2 = commentRepository.create({
      taskId: task.id,
      authorId: demoUser.id,
    });
    (comment2 as any).content = 'Great progress! Let me know if you need any help.';
    await commentRepository.save(comment2);
  }

  console.log('✅ Created comments');
  console.log('🎉 Seeding completed successfully!');
  console.log('');
  console.log('Demo credentials:');
  console.log('Email: demovanban@gmail.com');
  console.log('Password: Demo@123456');
  console.log('');
  console.log('Team member accounts (password: password123):');
  console.log('- sarah.johnson@company.com');
  console.log('- mike.chen@company.com');
  console.log('- emma.wilson@company.com');

  await AppDataSource.destroy();
}

seed().catch((error) => {
  console.error('❌ Seeding failed:', error);
  process.exit(1);
});
