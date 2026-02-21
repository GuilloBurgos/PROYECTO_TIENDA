document.getElementById("form").addEventListener("submit", (event) => {
  event.preventDefault();
  validarNombre();
  validarCodigo();
  validarPrecio();
  validarCategoria();
  validarCantidad();

  const errores = document.querySelectorAll(".is-invalid");

  if (errores.length > 0) {
    return;
  }

  guardarProductoLocalStorage();

  Swal.fire({
    icon: "success",
    title: "Registro exitoso",
    text: "El producto fue registrado correctamente",
    showConfirmButton: false,
    timer: 2000,
    timerProgressBar: true,
  }).then(()=>{
    window.location.href ="listadoProductos.html"
  })

  document.querySelector("form").reset();
  document.querySelectorAll('.is-valid, .is-invalid').forEach(input => {
  input.classList.remove('is-valid', 'is-invalid')
})
});


function validarCodigo() {
  const codigo = document.getElementById("codigo");
  const error = document.getElementById("error-codigo");

  if (codigo.value.trim() === "") {
    codigo.classList.add("is-invalid");
    codigo.classList.remove("is-valid");
    error.textContent = "El campo codigo es obligatorio";
  } else if (codigo.value.length > 8) {
    codigo.classList.add("is-invalid");
    codigo.classList.remove("is-valid");
    error.textContent = "El codigo no puede tener mas de 8 caracteres";
  } else {
    codigo.classList.add("is-valid");
    codigo.classList.remove("is-invalid");
  }
}

function validarNombre() {
  const nombre = document.getElementById("nombre");
  const error = document.getElementById("error-nombre");

  const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

  if (nombre.value.trim() === "") {
    nombre.classList.add("is-invalid");
    nombre.classList.remove("is-valid");
    error.textContent = "El nombre es obligatorio";
  } else if (!regex.test(nombre.value)) {
    nombre.classList.add("is-invalid");
    nombre.classList.remove("is-valid");
    error.textContent = "El nombre no debe contener numeros ni simbolos";
  } else {
    nombre.classList.add("is-valid");
    nombre.classList.remove("is-invalid");
  }
}

function validarCategoria() {
  const categoria = document.getElementById("categoria");
  const error = document.getElementById("error-categoria");

  if (categoria.value === "") {
    categoria.classList.add("is-invalid");
    categoria.classList.remove("is-valid");
  } else {
    categoria.classList.add("is-valid");
    categoria.classList.remove("is-invalid");
  }
}

function validarPrecio() {
  const precio = document.getElementById("precio");
  const error = document.getElementById("error-precio");

  if (precio.value.trim() === "") {
    precio.classList.add("is-invalid");
    precio.classList.remove("is-valid");
    error.textContent = "El campo precio no puede quedar vacio";
  } else if (precio.value <= 0) {
    precio.classList.add("is-invalid");
    precio.classList.remove("is-valid");
    error.textContent = "El precio debe ser mayor que cero";
  } else {
    precio.classList.add("is-valid");
    precio.classList.remove("is-invalid");
  }
}

function validarCantidad() {
  const cantidad = document.getElementById("cantidad");
  const error = document.getElementById("error-cantidad");

  if (cantidad.value === "") {
    cantidad.classList.add("is-invalid");
    cantidad.classList.remove("is-valid");
    error.textContent = "El campo cantidad es obligatorio";
  } else if (cantidad.value <= 0) {
    cantidad.classList.add("is-invalid");
    cantidad.classList.remove("is-valid");
    error.textContent = "La cantidad debe ser mayor que cero";
  } else if (!Number.isInteger(Number(cantidad.value))) {
    cantidad.classList.add("is-invalid");
    cantidad.classList.remove("is-valid");
    error.textContent = "La cantidad debe ser un numero entero";
  } else {
    cantidad.classList.add("is-valid");
    cantidad.classList.remove("is-invalid");
  }
}

function guardarProductoLocalStorage() {

  const producto = {
    codigo: document.getElementById("codigo").value.trim(),
    nombre: document.getElementById("nombre").value.trim(),
    categoria: document.getElementById("categoria").value,
    precio: Number(document.getElementById("precio").value),
    cantidad: Number(document.getElementById("cantidad").value),
  };

  let productos = JSON.parse(localStorage.getItem("productos")) || [];

  const index = localStorage.getItem("productoEditar");

  if (index !== null) {
    
    productos[index] = producto;
    localStorage.removeItem("productoEditar");
  } else {
    
    productos.push(producto);
  }

  localStorage.setItem("productos", JSON.stringify(productos));
}


document.getElementById("nombre").addEventListener("input", validarNombre);
document.getElementById("codigo").addEventListener("input", validarCodigo);
document.getElementById("categoria").addEventListener("change", validarCategoria);
document.getElementById("precio").addEventListener("input", validarPrecio);
document.getElementById("cantidad").addEventListener("input", validarCantidad);


document.addEventListener("DOMContentLoaded", () => {

  const index = localStorage.getItem("productoEditar");

  if (index !== null) {

    const productos = JSON.parse(localStorage.getItem("productos")) || [];
    const producto = productos[index];

    document.getElementById("codigo").value = producto.codigo;
    document.getElementById("nombre").value = producto.nombre;
    document.getElementById("categoria").value = producto.categoria;
    document.getElementById("precio").value = producto.precio;
    document.getElementById("cantidad").value = producto.cantidad;

    // Opcional pero recomendable
    document.getElementById("codigo").setAttribute("readonly", true);

    document.querySelector("h2").textContent = "Editar producto";
  }

});
