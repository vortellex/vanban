import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { Project } from './Project';
import { User } from './User';
import { Comment } from './Comment';

@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar' })
  title!: string;

  @Column({ type: 'text', nullable: true })
  description!: string;

  @Column({ type: 'varchar', default: 'todo' })
  status!: 'todo' | 'in-progress' | 'in-review' | 'done';

  @Column({ type: 'varchar', default: 'medium' })
  priority!: 'low' | 'medium' | 'high' | 'urgent';

  @Column({ type: 'datetime', nullable: true })
  dueDate!: Date;

  @ManyToOne(() => Project, project => project.tasks, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'projectId' })
  project!: Project;

  @Column()
  projectId!: string;

  @ManyToOne(() => User, user => user.assignedTasks, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'assigneeId' })
  assignee!: User | null;

  @Column({ nullable: true })
  assigneeId!: string | null;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @OneToMany(() => Comment, comment => comment.task, { cascade: true })
  comments!: Comment[];
}