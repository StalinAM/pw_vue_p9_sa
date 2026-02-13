<template>
  <div class="container">
    <form @submit.prevent="obtenerToken">
      <h1>Iniciar Sesion</h1>
      <div>
        <label for="">Usuario</label>
        <input v-model="user" type="text" />
      </div>
      <div>
        <label for="">Contaseña</label>
        <input v-model="password" type="password" />
      </div>
      <div>
        <label for="">Rol</label>
        <p>Admin</p>
      </div>
      <div>
        <label for="">Token</label>
        <p>{{ token }}</p>
      </div>
      <button>Obtener</button>
    </form>
  </div>
</template>
<script>
import { obetenerTokenFacade } from '@/clients/authClient'

export default {
  data() {
    return {
      user: null,
      password: null,
      token: null
    }
  },
  methods: {
    async obtenerToken() {
      this.token = await obetenerTokenFacade(this.user, this.password)
      console.log(this.token)
    }
  }
}
</script>
<style></style>
