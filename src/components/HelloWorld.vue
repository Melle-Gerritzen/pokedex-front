<script>

export default {

  name:'HelloWorld',

  props: {

    msg:String,

  },

  data() {

    return{

      count:0

    }

  }

}

</script>



<template>

  <h1>{{msg}}</h1>



  <div class="card">

    <button type="button" @click="count++">count is {{count}}</button>

  </div>

</template>



<style scoped>

</style>



Pas daarna je vite.config.js aan door je "defineConfig" aan te passen naar het onderstaande:



export default defineConfig({

plugins: [vue()],

server: {cors: true}

})


