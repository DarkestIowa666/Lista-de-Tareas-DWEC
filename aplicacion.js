let btnagregar = document.querySelector('#agregarTarea')
let titulo = document.querySelector('#titulo')
let descripcion = document.querySelector('#descripcion')
let descripcion2 = document.querySelector('#descripcion2')
let descripcion3 = document.querySelector('#descripcion3')
let descripcion4 = document.querySelector('#descripcion4')
let tareaspendientes = document.querySelector('#tareaspendientes')

let btn
let id = 0
let info = []
actualizarTareas()

btnagregar.addEventListener('click', () => {
    const tarea = {
        'id': id,
        'titulo': titulo.value,
        'descripcion': descripcion.value,
        'descripcion2': descripcion2.value,
        'descripcion3': descripcion3.value,
        'descripcion4': descripcion4.value,
     
    }
    if(info==null){
        info = []
    }
    info.push(tarea)
    localStorage.setItem("tareas",JSON.stringify(info))
    actualizarTareas()
})

//let infostring = JSON.stringify(info)

function editarTarea(id){
    const tarea = info.find(t => t.id === id);

    if (tarea) {
        const modal = document.createElement('div');
        modal.classList.add('modal');
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close" onclick="closeModal(this.parentElement.parentElement)">&times;</span>
                <h2>Editar Tarea</h2>
                <label for="titulo">Título:</label>
                <input type="text" id="titulo${tarea.id}" value="${tarea.titulo}" required>
                <br><br>
                <label for="descripcion">Descripción:</label>
                <input type="text" id="descripcion${tarea.id}" value="${tarea.descripcion}" required>
                <label for="descripcion2">Descripción2:</label>
                <input type="text" id="descripcion2${tarea.id}" value="${tarea.descripcion2}" required>
                <label for="descripcion3">Descripción3:</label>
                <input type="text" id="descripcion3${tarea.id}" value="${tarea.descripcion3}" required>
                <label for="descripcion4">Descripción4:</label>
                <input type="text" id="descripcion4${tarea.id}" value="${tarea.descripcion4}" required>
                <br><br>
                <button id="confirmEditButton">Confirmar</button>
            </div>
        `;
        document.body.appendChild(modal);
        modal.style.display = 'block';
        document.getElementById('confirmEditButton').addEventListener('click', function() {
            const nuevoTitulo = document.getElementById(`titulo${tarea.id}`).value;
            const nuevaDescripcion = document.getElementById(`descripcion${tarea.id}`).value;
            const nuevaDescripcion2 = document.getElementById(`descripcion2${tarea.id}`).value;
            const nuevaDescripcion3 = document.getElementById(`descripcion3${tarea.id}`).value;
            const nuevaDescripcion4 = document.getElementById(`descripcion4${tarea.id}`).value;
            if (nuevoTitulo && nuevaDescripcion) {
                tarea.titulo = nuevoTitulo;
                tarea.descripcion = nuevaDescripcion;
                tarea.descripcion2 = nuevaDescripcion2;
                tarea.descripcion3 = nuevaDescripcion3;
                tarea.descripcion4 = nuevaDescripcion4;
                closeModal(modal);
                localStorage.setItem("tareas", JSON.stringify(info)); 
                actualizarTareas(); 
                
            }
            else{
                alert('Por favor, completa ambos campos.');
            }
        });
    }
}
    
    
function closeModal(modal) {
    modal.style.display = 'none'; // Ocultar el modal
    document.body.removeChild(modal); // Eliminar el modal del DOM
}

function borrarTarea(id){
    const tareaeliminar = info.findIndex(element => element.id == id);
    if(tareaeliminar != -1){
        info.splice(tareaeliminar,1)
        localStorage.setItem("tareas",JSON.stringify(info))
        actualizarTareas()
    }
}



function actualizarTareas() {
    let infoStorage = localStorage.getItem("tareas");
    info = JSON.parse(infoStorage);
    let maximo = id
    let insertarpendientes = '';
    let insertarcompletadas = '';
    if(info.length != 0){
        info.forEach(element => {
            if(element.id > maximo){
                maximo = element.id
            }
        });
    
    id = maximo + 1
    let infoStorage = localStorage.getItem("tareas");
    info = JSON.parse(infoStorage);
    
    
    info.forEach(element => {
        const menuOpciones = `
    <div class="menu-opciones">
        <button class="btn-menu" onclick="toggleMenu(event)">☰</button>
        <div class="opciones" style="display: none;">
            <button class="btneditado" style="color: black;" onclick="editarTarea(${element.id})">Editar</button>
            <button class="btnborradoo" style="color: black;" onclick="borrarTarea(${element.id})">Borrar</button>
        </div>
    </div>

`;

        //if (element.completada == false) {
            insertarpendientes += `
                <li class="tarea-pendiente">
                    <div class="tarea-contenido">
                        <h3>${element.titulo}</h3>
                        <p>${element.descripcion}</p>
                        <p>${element.descripcion2}</p>
                        <p>${element.descripcion3}</p>
                        <p>${element.descripcion4}</p>
                    </div>
                    <div class="tarea-acciones">
                        <button class="btn-circular" onclick="completarTarea(${element.id})">✔</button>
                        ${menuOpciones}
                    </div>
                </li>
            `;
        /*} else {
            insertarcompletadas += `
                <li class="tarea-completada">
                    <div class="tarea-contenido">
                        <h3>${element.titulo}</h3>
                        <p>${element.descripcion}</p>
                    </div>
                    <div class="tarea-acciones">
                        <button class="btn-circular btncierre" onclick="completarTarea(${element.id})">X</button>
                        ${menuOpciones}
                    </div>
                </li>
            `;
        }*/
    });
    }
    tareaspendientes.innerHTML = insertarpendientes
    
}

function toggleMenu(event) {

    const opciones = event.target.nextElementSibling; // Selecciona el menú de opciones
    const allMenus = document.querySelectorAll('.opciones'); // Selecciona todos los menús
    // Cierra todos los menús abiertos
    allMenus.forEach(menu => {
        if (menu !== opciones) {
            menu.style.display = 'none';
        }
    });
    // Alterna el menú actual
    opciones.style.display = opciones.style.display === 'none' || opciones.style.display === '' ? 'block' : 'none';

}

