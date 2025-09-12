import { get } from 'http';
import ProductosPage from './ProductosPage';

async function getProductos(){

  const res = await fetch('http://localhost:3001/producto', {

    cache: 'no-store'

  });
  
  if(!res.ok){

    throw new Error('No se pudieron cargar los productos');

  }

  return res.json();

}

export async function actualizarStock(id: number, stock: number){

  const res = await fetch(`http://localhost:3001/producto/${id}/stock`, {

    method: "PATCH",
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ stock }),

  });

  if(!res.ok) throw new Error('Error al actualizar el stock');

  const productoActualizado = await res.json();
  console.log('Stock actualizado:', productoActualizado);
  return productoActualizado;

}

export default async function Page() {
  const productos = await getProductos();

  return <ProductosPage productos={productos} />;
}



