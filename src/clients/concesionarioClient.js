import axios from 'axios'

const URL = 'http://localhost:8080/concesionario/api/v1.0/vehiculos'
const TOKEN = localStorage.getItem('token')

async function guardar(vehiculo) {
  return await axios.post(`${URL}`, vehiculo, {
    headers: { Authorization: `Bearer ${TOKEN}` }
  })
}
async function listar() {
  return await axios.get(`${URL}`, {
    headers: {
      Authorization: `Bearer ${TOKEN}`
    }
  })
}
async function eliminar(id) {
  return await axios.delete(`${URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${TOKEN}`
    }
  })
}

export async function guardarFacade(vehiculo) {
  return await guardar(vehiculo)
}
export async function listarFacade() {
  return await listar()
}
export async function eliminarFacade(id) {
  return await eliminar(id)
}
