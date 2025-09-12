'use client';

import { Package, Search, Filter, Grid, List, AlertTriangle } from 'lucide-react';
import { useState } from 'react';
import Modal from '../../components/Modal';
import { platform } from 'os';
import { actualizarStock } from './page';
import toast from 'react-hot-toast';


// async function getProductos(){
//     const res = await fetch('http://localhost:3001/producto',{
//         cache: 'no-store',
//     });

//     if(!res.ok){
//         throw new Error('No se pudieron cargar los productos');
//     }

//     return res.json();
// }

// Componente para el indicador de color
const ColorIndicator = ({ color }: { color: string }) => {
    const getColorClass = (color: string) => {
        const normalizedColor = color.toLowerCase();
        const colorMap: { [key: string]: string } = {
            'blanco': 'bg-white border-2 border-gray-300',
            'negro': 'bg-black',
            'amarillo': 'bg-yellow-400',
            'azul': 'bg-blue-500',
            'rojo': 'bg-red-500',
            'verde': 'bg-green-500',
            'naranja': 'bg-orange-500',
            'morado': 'bg-purple-500',
            'rosa': 'bg-pink-500',
            'transparente': 'bg-gradient-to-br from-white to-gray-100 border-2 border-gray-300',
            'plateado': 'bg-gray-400',
            'dorado': 'bg-yellow-600'
        };
        return colorMap[normalizedColor] || 'bg-gray-400';
    };

    return (
        <div className={`w-6 h-6 rounded-full ${getColorClass(color)} shadow-md`}></div>
    );
};

// Componente para tarjeta de producto
const ProductCard = ({ producto }: { producto: any }) => {
  const [cantidad, setCantidad] = useState(1);
  const [modo, setModo] = useState<"add" | "remove" | null>(null);
  const [stock, setStock] = useState(producto.stock);

  const isLowStock = stock < 10;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    let nuevoStock =
      modo === "add"
        ? stock + cantidad
        : Math.max(0, stock - cantidad);

    try {
      await actualizarStock(producto.id, nuevoStock);

      setStock(nuevoStock); 
      toast.success("✅ ¡Stock actualizado con éxito!");

      setModo(null); 
    } catch {
      toast.error("❌ Error al actualizar stock");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group">
      {/* Header con gradiente */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Package className="text-white w-6 h-6" />
            <ColorIndicator color={producto.color} />
          </div>
          <div className="text-white text-sm font-medium bg-white/20 px-3 py-1 rounded-full">
            {producto.acabado}
          </div>
        </div>
      </div>

      {/* Contenido */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-green-600 transition-colors">
          {producto.nombre}
        </h3>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-600 text-sm font-medium">Color:</span>
            <div className="flex items-center space-x-2">
              <ColorIndicator color={producto.color} />
              <span className="text-gray-800 text-sm capitalize">{producto.color}</span>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-gray-600 text-sm font-medium">Dimensiones:</span>
            <span className="text-gray-800 text-sm">
              {producto.ancho} x {producto.largo}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-gray-600 text-sm font-medium">Stock:</span>
            <span
              className={`text-sm font-bold ${
                isLowStock ? "text-red-600" : "text-green-600"
              }`}
            >
              {stock} unidades
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-gray-600 text-sm font-medium">Precio:</span>
            <span className="text-green-600 text-lg font-bold">${producto.precio}</span>
          </div>
        </div>

        <div className="flex flex-col justify-between h-full">
          {/* Sección de alerta */}
          <div className="mt-4">
            {isLowStock ? (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-red-600" />
                <p className="text-red-700 text-sm font-medium">
                  Stock bajo - Reordenar pronto
                </p>
              </div>
            ) : (
              // Reservar el espacio aunque no haya alerta
              <div className="p-3 invisible">
                <p className="text-sm">placeholder</p>
              </div>
            )}
          </div>

          {/* Botones */}
          <div className="flex justify-end gap-4 mt-6">
            <button
              onClick={() => setModo("add")}
              className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-2 px-4 rounded-lg hover:from-green-700 hover:to-blue-700 transition-all duration-200 transform hover:scale-105"
            >
              Add
            </button>
            <button
              onClick={() => setModo("remove")}
              className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-2 px-4 rounded-lg hover:from-green-700 hover:to-blue-700 transition-all duration-200 transform hover:scale-105"
            >
              Remove
            </button>
          </div>

          {/* Formulario */}
          {modo && (
            <form
              onSubmit={handleSubmit}
              className="mt-4 flex items-center gap-2"
            >
              <input
                type="number"
                min={1}
                value={cantidad}
                onChange={(e) => setCantidad(parseInt(e.target.value))}
                className="border p-2 rounded w-20 text-black"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-3 py-2 rounded hover:bg-blue-700"
              >
                Confirmar
              </button>
              <button
                type="button"
                onClick={() => setModo(null)}
                className="text-gray-500 px-3 py-2"
              >
                Cancelar
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

// // Componente para fila de producto (vista lista)
// const ProductRow = ({ producto }: { producto: any }) => {
//     const isLowStock = producto.stock < 10;
    
//     return (
//         <div className="bg-white rounded-lg shadow-md p-4 mb-3 border border-gray-100 hover:shadow-lg transition-all duration-200">
//             <div className="flex items-center justify-between">
//                 <div className="flex items-center space-x-4">
//                     <div className="p-2 bg-gradient-to-r from-green-600 to-blue-600 rounded-lg">
//                         <Package className="text-white w-5 h-5" />
//                     </div>
//                     <div className="flex items-center space-x-3">
//                         <ColorIndicator color={producto.color} />
//                         <div>
//                             <h3 className="font-semibold text-gray-800 hover:text-green-600 cursor-pointer">
//                                 {producto.nombre}
//                             </h3>
//                             <p className="text-sm text-gray-600">{producto.acabado}</p>
//                         </div>
//                     </div>
//                 </div>
                
//                 <div className="flex items-center space-x-6">
//                     <div className="text-sm">
//                         <span className="text-gray-600">Color: </span>
//                         <span className="text-gray-800 font-medium capitalize">{producto.color}</span>
//                     </div>
                    
//                     <div className="text-sm">
//                         <span className="text-gray-600">Dimensiones: </span>
//                         <span className="text-gray-800 font-medium">{producto.ancho} x {producto.largo}</span>
//                     </div>
                    
//                     <div className="text-sm">
//                         <span className="text-gray-600">Stock: </span>
//                         <span className={`font-bold ${isLowStock ? 'text-red-600' : 'text-green-600'}`}>
//                             {producto.stock}
//                         </span>
//                     </div>
                    
//                     <div className="text-sm">
//                         <span className="text-gray-600">Precio: </span>
//                         <span className="text-green-600 font-bold">${producto.precio}</span>
//                     </div>
                    
//                     {isLowStock && (
//                         <div className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full whitespace-nowrap">
//                             Stock bajo
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

export default function ProductosPage({ productos }: {productos: any[] }){
    const [ modalOpen, setModalOpen ] = useState(false);

    const abrirFormulario = () => setModalOpen(true);
    const cerrarFormulario = () => setModalOpen(false);

    const [ form, setForm ] = useState({

        nombre: '',
        color: '',
        acabado: '',
        stock: '',
        precio: '',
        ancho: '',
        largo: '',

    });

    const [busqueda, setBusqueda] = useState("");
    const [filtro, setFiltro] = useState("Todos los acabados");

    const categorias = Array.from(new Set(productos.map(p => p.acabado)));
    const filtradoProductos = productos.filter((p: any) =>{

        const matchBusqueda = 
        filtro === "" ||
        p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        p.color.toLowerCase().includes(busqueda.toLowerCase()) ||
        p.acabado.toLowerCase().includes(busqueda.toLowerCase());

        const matchAcabado =
        filtro === "Todos los acabados" ||
        p.acabado.toLowerCase() === filtro.toLowerCase();

        return matchBusqueda && matchAcabado;

    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const enviar = async (e: React.FormEvent) => {

        e.preventDefault();


        const payload = {
            ...form,
            stock: parseInt(form.stock),
            precio: parseFloat(form.precio),
            ancho: parseFloat(form.ancho),
            largo: parseFloat(form.largo),
        };
        const res = await fetch('http://localhost:3001/producto',{

            method: 'POST',
            headers: { 'Content-type': 'application/json' },
            body: JSON.stringify(payload),

        });

        if(res.ok){

            alert('Producto agregado');
            cerrarFormulario();
            window.location.reload();

        }else{

            alert('Error al guardar');

        }

    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
            {/* Header */}
            <div className="bg-white shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        <div className="flex items-center space-x-4">
                            <div className="p-3 bg-gradient-to-r from-green-600 to-blue-600 rounded-xl">
                                <Package className="text-white w-8 h-8" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold text-gray-800">Inventario de Viniles</h1>
                                <p className="text-gray-600">Gestión de productos adhesivos</p>
                            </div>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                            <div className="text-right">
                                <p className="text-sm text-gray-600">Total de productos</p>
                                <p className="text-2xl font-bold text-green-600">{productos.length}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Controles */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <div className="bg-white rounded-xl shadow-md p-6 mb-6">
                    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 items-center justify-between">
                        
                        {/*Input de busqueda*/}
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Buscar por nombre, color, acabado..."
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent placeholder:text-gray-500 text-black"
                                value={busqueda}
                                onChange={(e) => setBusqueda(e.target.value)}
                            />
                        </div>
                        
                        {/*Filtro de seleccion*/}
                        <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2">
                                <Filter className="w-5 h-5 text-black-400" />
                                <select 
                                value={filtro}
                                onChange={(e) => setFiltro(e.target.value)}
                                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent text-black">
                                    <option>Todos los acabados</option>
                                    {categorias.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Estadísticas rápidas */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-white rounded-lg shadow-md p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Total Productos</p>
                                <p className="text-2xl font-bold text-gray-800">{productos.length}</p>
                            </div>
                            <div className="p-3 bg-blue-100 rounded-full">
                                <Package className="w-6 h-6 text-blue-600" />
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-white rounded-lg shadow-md p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Stock Bajo</p>
                                <p className="text-2xl font-bold text-red-600">
                                    {productos.filter((p: any) => p.stock < 10).length}
                                </p>
                            </div>
                            <div className="p-3 bg-red-100 rounded-full">
                                <AlertTriangle className="w-6 h-6 text-red-600" />
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-white rounded-lg shadow-md p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Valor Total</p>
                                <p className="text-2xl font-bold text-green-600">
                                    ${productos.reduce((acc: number, p: any) => acc + (p.precio * p.stock), 0).toLocaleString()}
                                </p>
                            </div>
                            <div className="p-3 bg-green-100 rounded-full">
                                <Package className="w-6 h-6 text-green-600" />
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-white rounded-lg shadow-md p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Categorías</p>
                                <p className="text-2xl font-bold text-purple-600">
                                    {new Set(productos.map((p: any) => p.acabado)).size}
                                </p>
                            </div>
                            <div className="p-3 bg-purple-100 rounded-full">
                                <Filter className="w-6 h-6 text-purple-600" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Lista de productos */}
                <div className="mb-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-semibold text-gray-800">
                            Productos ({filtradoProductos.length})
                        </h2>
                        <button
                            onClick={abrirFormulario}
                            className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:from-green-700 hover:to-blue-700 transition-all"
                        >
                            Agregar Producto
                        </button>
                        
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filtradoProductos.map((producto: any) => (
                            <ProductCard key={producto.id} producto={producto} />
                        ))}
                    </div>
                </div>
                
                {filtradoProductos.length === 0 && (
                    <div className="text-center py-12">
                        <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600 text-lg">No se encontraron productos</p>
                        <p className="text-gray-500 text-sm">Agrega tu primer producto para comenzar</p>
                    </div>
                )}
            </div>
            {/* MODAL */}
            <Modal isOpen={modalOpen} onClose={cerrarFormulario}>
                <h2 className="text-xl font-bold mb-4 text-black">Agregar nuevo producto</h2>
                <form className="space-y-4" onSubmit={enviar}>
                    
                    <div>
                    <label htmlFor="nombre" className="block text-sm font-medium text-black">Nombre</label>
                    <input
                        type="text"
                        name="nombre"
                        id="nombre"
                        placeholder="Ej. Vinil Mate"
                        className="border w-full p-2 rounded text-black"
                        value={form.nombre}
                        onChange={handleChange}
                        required
                    />
                    </div>

                    <div>
                    <label htmlFor="color" className="block text-sm font-medium text-black">Color</label>
                    <input
                        type="text"
                        name="color"
                        id="color"
                        placeholder="Ej. Blanco"
                        className="border w-full p-2 rounded text-black"
                        value={form.color}
                        onChange={handleChange}
                        required
                    />
                    </div>

                    <div>
                    <label htmlFor="acabado" className="block text-sm font-medium text-black">Acabado</label>
                    <input
                        type="text"
                        name="acabado"
                        id="acabado"
                        placeholder="Ej. Brillante"
                        className="border w-full p-2 rounded text-black"
                        value={form.acabado}
                        onChange={handleChange}
                        required
                    />
                    </div>

                    <div>
                    <label htmlFor="stock" className="block text-sm font-medium text-black">Stock</label>
                    <input
                        type="number"
                        name="stock"
                        id="stock"
                        placeholder="Ej. 25"
                        className="border w-full p-2 rounded text-black"
                        value={form.stock}
                        onChange={handleChange}
                        min={1}
                    />
                    </div>

                    <div>
                    <label htmlFor="precio" className="block text-sm font-medium text-black">Precio</label>
                    <input
                        type="number"
                        name="precio"
                        id="precio"
                        placeholder="Ej. 199.99"
                        className="border w-full p-2 rounded text-black"
                        value={form.precio}
                        onChange={handleChange}
                        min={1}
                    />
                    </div>

                    <div>
                    <label htmlFor="ancho" className="block text-sm font-medium text-black">Ancho</label>
                    <input
                        type="number"
                        name="ancho"
                        id="ancho"
                        placeholder="Ej. 1.2"
                        className="border w-full p-2 rounded text-black"
                        value={form.ancho}
                        onChange={handleChange}
                        min={1}
                    />
                    
                    {parseFloat(form.ancho) <= 0 && (
                        <p className="text-sm text-red-600 mt-1">⚠️ El ancho no puede ser 0</p>
                    )}
                    </div>

                    <div>
                    <label htmlFor="largo" className="block text-sm font-medium text-black">Largo</label>
                    <input
                        type="number"
                        name="largo"
                        id="largo"
                        placeholder="Ej. 5.5"
                        className="border w-full p-2 rounded text-black"
                        value={form.largo}
                        onChange={handleChange}
                        min={1}
                    />
                    {parseFloat(form.largo) <= 0 && (
                        <p className="text-sm text-red-600 mt-1">⚠️ El largo no puede ser 0</p>
                    )}
                    </div>

                    <button
                    type="submit"
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                    >
                    Guardar
                    </button>
                </form>
            </Modal>

        </div>
      

    );
}