<template>
  <table class="tabla-datos">
    <thead>
      <tr>
        <th>ID</th>
        <th>Marca</th>
        <th>Chasis</th>
        <th>Fecha Matricula</th>
        <th>Accion</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="row in rows" :key="idx">
        <td>
          {{ row.id }}
        </td>
        <td>
          {{ row.marca }}
        </td>
        <td>
          {{ row.chasis }}
        </td>
        <td>
          {{ row.fechaMatricula }}
        </td>
        <td><button @click="eliminar(row.id)">Borrar</button></td>
      </tr>
    </tbody>
  </table>
</template>

<script>
import { eliminarFacade, listarFacade } from '@/clients/concesionarioClient'

export default {
  name: 'Tabla',
  props: {
    rows: {
      type: Array,
      required: true
    }
  },
  methods: {
    async listar() {
      await listarFacade()
    },
    async eliminar(id) {
      await eliminarFacade(id)
    }
  },
  mounted() {
    this.listar()
  }
}
</script>

<style scoped>
.tabla-datos {
  width: 100%;
  border-collapse: collapse;
}
.tabla-datos th,
.tabla-datos td {
  border: 1px solid #ccc;
  padding: 8px;
  text-align: left;
}
.tabla-datos th {
  background: #f4f4f4;
}
</style>
