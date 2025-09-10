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

export default async function Page() {
  const productos = await getProductos();

  return <ProductosPage productos={productos} />;
}


