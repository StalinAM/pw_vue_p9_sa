<template>
  <div class="container">
    <form>
      <h1>Guardar Vehiculo</h1>
      <div>
        <label for="">Token</label>
        <input type="text" />
      </div>
      <div>
        <label for="">Marca</label>
        <input v-model="vehiculo.marca" type="text" />
      </div>
      <div>
        <label for="">Modelo</label>
        <input v-model="vehiculo.modelo" type="text" />
      </div>
      <div>
        <label for="">Chasis</label>
        <input v-model="vehiculo.chasis" type="text" />
      </div>
      <div>
        <div>
          <label for="">Fecha de matricula</label>
          <input v-model="vehiculo.fechaMatricula" type="date" />
        </div>
        <div>
          <label for="">Fecha de fabricacion</label>
          <input v-model="vehiculo.fechaFabricacion" type="date" />
        </div>
      </div>
      <div>
        <button>Guardar</button>
      </div>
    </form>
  </div>
</template>
<script>
import { guardarFacade } from '@/clients/concesionarioClient'

export default {
  data() {
    return {
      vehiculo: {
        marca: null,
        modelo: null,
        chasis: null,
        fechaMatricula: null,
        fechaFabricacion: null
      }
    }
  },
  methods: {
    async guardar() {
      await guardarFacade(this.vehiculo)
    }
  }
}
</script>
<style scoped>
form {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(60, 60, 60, 0.07);
  padding: 2em;
  max-width: 500px;
  margin: 2em auto;
  display: flex;
  flex-direction: column;
  gap: 1.2em;
}

form h1 {
  text-align: center;
  margin-bottom: 1em;
  color: #2c3e50;
}

form label {
  display: block;
  margin-bottom: 0.3em;
  color: #333;
  font-weight: 500;
}

form input[type='text'],
form input[type='date'] {
  width: 100%;
  padding: 0.5em;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1em;
  box-sizing: border-box;
}

form button {
  background: #4fc08d;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 0.7em 1.5em;
  font-size: 1em;
  cursor: pointer;
  transition: background 0.2s;
}
form button:hover {
  background: #38a169;
}

form > div {
  margin-bottom: 0.7em;
}

form > div > div {
  display: inline-block;
  width: 48%;
  vertical-align: top;
}
form > div > div:first-child {
  margin-right: 4%;
}
</style>
