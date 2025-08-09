import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryColumn()
  id: string;

  @Column({ name: 'first_name' })
  first_name: string;

  @Column({ name: 'last_name' })
  last_name: string;

  @Column({ name: 'phone_number' })
  phone_number: string;

  @Column()
  email: string;

  @Column({ name: 'profile_image', nullable: true })
  profile_image?: string;

  @Column({ nullable: true })
  username?: string;
}
