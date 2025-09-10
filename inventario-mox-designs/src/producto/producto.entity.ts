import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';


@Entity()
export class Producto{

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    nombre: string;

    @Column()
    color: string;

    @Column()
    ancho: number;

    @Column()
    largo: number;

    @Column()
    acabado: string;

    @Column()
    stock: number;

    @Column()
    precio: number;
    

}