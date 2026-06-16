import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Service } from '../services/service.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  name: string;

  // Contraseña en texto plano: el parcial pide login SIMULADO, no cifrado.
  @Column()
  password: string;

  // Un freelancer puede publicar muchos servicios.
  @OneToMany(() => Service, (service) => service.provider)
  services: Service[];
}
