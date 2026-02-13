import axios from 'axios'

const URL = 'http://localhost:8082/auth/usuarios'

async function obtenerToken(user, password) {
  const resp = await axios.get(`${URL}?user=${user}&password=${password}`)
  const token = resp.data.accessToken
  localStorage.setItem('token', token)
  return token
}

export async function obetenerTokenFacade(user, password) {
  return await obtenerToken(user, password)
}
