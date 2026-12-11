
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('internship_applications')
export class InternshipApplication {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  matricula: string;

  @Column()
  empresa: string;

  @Column()
  area: string;

  @Column()
  horas: number;

  @Column({
    type: 'enum',
    enum: ['PRESENCIAL', 'REMOTA', 'HIBRIDA'],
  })
  modalidad: 'PRESENCIAL' | 'REMOTA' | 'HIBRIDA';

  @Column({
    type: 'enum',
    enum: ['PENDIENTE', 'APROBADA', 'RECHAZADA'],
    default: 'PENDIENTE',
  })
  estado: 'PENDIENTE' | 'APROBADA' | 'RECHAZADA';

  @CreateDateColumn()
  fechaSolicitud: Date;
}
