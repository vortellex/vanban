import { DataSource } from 'typeorm';
import dotenv from 'dotenv';
import path from 'path';
import { User } from '../models/User';
import { Project } from '../models/Project';
import { Task } from '../models/Task';
import { Comment } from '../models/Comment';
import { ProjectMember } from '../models/ProjectMember';

dotenv.config();

const usePostgres = process.env.DATABASE_URL?.startsWith('postgresql');

export const AppDataSource = new DataSource(
  usePostgres
    ? {
        type: 'postgres',
        url: process.env.DATABASE_URL,
        synchronize: true,
        logging: false,
        entities: [User, Project, Task, Comment, ProjectMember],
      }
    : {
        type: 'sqlite',
        database: process.env.DATABASE_PATH || path.join(__dirname, '../../data/vanban.sqlite'),
        synchronize: true,
        logging: false,
        entities: [User, Project, Task, Comment, ProjectMember],
      }
);
