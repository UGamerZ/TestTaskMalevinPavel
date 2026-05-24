import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { WorkType } from '../work-types/work-type.entity';

@Entity('work_records')
export class WorkRecord {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'date' })
  date: Date;

  @ManyToOne(() => WorkType, { eager: true })
  workType: WorkType;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  volume: number;

  @Column()
  executorFullName: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
