function cargarProductos(){
    const tabla = document.getElementById('tabla-productos')
    tabla.innerHTML = ''

    const productos = JSON.parse(localStorage.getItem("productos")) || []

    if (productos.length === 0) {
        tabla.innerHTML =`<tr><td colspan="6" class="text-center">No hay productos registrados</td></tr>`
        return
    }

    productos.forEach((producto, index) => {
    tabla.innerHTML +=`
     <tr>
       <td>${producto.codigo}</td>
       <td>${producto.nombre}</td>
       <td>${producto.categoria}</td>
       <td>${producto.precio}</td>
       <td>${producto.cantidad}</td>
       <td>
         <button class="btn btn-warning btn-sm" onclick = "editarProducto(${index})">Editar</button>
         <button class = "btn btn-danger btn-sm" onclick="eliminarProducto(${index})">Eliminar</button>
       </td>         
     </tr>
    `
});
}


function eliminarProducto(index){
  Swal.fire({
    title: "¿Está seguro?",
    text: "Este producto será eliminado",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, eliminar",
    cancelButtonText: "Cancelar",
  }).then((result) => {
    if (result.isConfirmed) {
      const productos = JSON.parse(localStorage.getItem("productos")) || [];
      productos.splice(index, 1);
      localStorage.setItem("productos", JSON.stringify(productos));
      cargarProductos();

      Swal.fire("Eliminado", "El producto fue eliminado", "success");
    }
  });
}

function editarProducto(index){
  localStorage.setItem("productoEditar",index)
  window.location.href = "form_crud.html"
}
document.addEventListener("DOMContentLoaded",cargarProductos)

