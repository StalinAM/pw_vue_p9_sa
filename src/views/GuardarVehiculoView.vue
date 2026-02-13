<script>
import Formulario from '@/components/Formulario.vue'
import Tabla from '@/components/Tabla.vue'

export default {
  components: {
    Tabla,
    Formulario
  }
}
</script>

<template>
  <div class="container">
    <main>
      <Formulario />
      <Tabla />
    </main>
  </div>
</template>
