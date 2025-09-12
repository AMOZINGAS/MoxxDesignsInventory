import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Producto } from './producto.entity';
import { Repository } from 'typeorm';
import { CrearProductoDTO } from './producto.dto';
import { prependListener } from 'process';

@Injectable()
export class ProductoService {

    constructor(

        @InjectRepository(Producto)
        private productoRepo: Repository<Producto>,

    ){}

    async createProducto(data: CrearProductoDTO): Promise<Producto>{

        const producto = new Producto();
        producto.nombre = data.nombre;
        producto.color = data.color;
        producto.ancho = data.ancho;
        producto.largo = data.largo;
        producto.acabado = data.acabado;
        producto.stock = data.stock;
        producto.precio = data.precio;

        return this.productoRepo.save(producto);

    }

    async obtenerTodos(): Promise<Producto[]> {

        return this.productoRepo.find();

    }

    async actualizarStock(id: number, stock: number): Promise<Producto>{

        const producto = await this.productoRepo.findOneBy( { id } );

        if(!producto){

            throw new Error('Producto no encontrado');

        }

        producto.stock = stock;
        return this.productoRepo.save(producto);

    }

    

}
