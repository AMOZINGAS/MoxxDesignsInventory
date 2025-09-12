import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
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

    @Patch(':id/stock')
    async actualizarStock(

        @Param('id') id:number,
        @Body('stock') stock: number,

    ): Promise<Producto> {

        return this.productoService.actualizarStock(id, stock);

    }



}
