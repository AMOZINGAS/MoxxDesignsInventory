import { Body, Controller, Get, Post } from '@nestjs/common';
import { ProductoService } from './producto.service';
import { CrearProductoDTO } from './producto.dto';
import { Producto } from './producto.entity';

@Controller('producto')
export class ProductoController {

    constructor(private readonly productoService: ProductoService){}

    @Post()
    async crear(@Body() data: CrearProductoDTO): Promise<Producto>{

        return this.productoService.createProducto(data);        

    }

    @Get()
    async obtener (): Promise<Producto[]> {

        return this.productoService.obtenerTodos();

    }


}
