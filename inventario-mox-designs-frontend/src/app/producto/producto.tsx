
async function getProductos(){

    const res = await fetch('http://localhost:3001/producto',{

        cache: 'no-store',

    });

    if(!res.ok){

        throw new Error('No se pudieron cargar los productos');

    }

    return res.json();


}

export default async function ProductosPage(){

    const productos = await getProductos();

    return (

        <div>

            <h1>

                Inventario

            </h1>
            <ul>

                {productos.map((p: any) => (
<div>
                    <li key={p.id}>

                        <strong>

                            {p.nombre}

                        </strong>

                        

                    </li>

                    <h1>{p.color}</h1>
                    <h1>{p.stock}</h1>
</div>
                ))}

            </ul>

        </div>

    )

}