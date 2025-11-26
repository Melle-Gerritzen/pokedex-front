<script>
export default {
  data() {
    return {
      users: [],
      pokemons: [],
      errormsg: '',
    }
  },
  methods: {
    loadAll() {
      fetch('http://127.0.0.1:3001/pokemons/user/add')
          .then(data => {
            if (!data.ok) {
              this.errormsg = 'Error!';
              return;
            }
            return data.json();
          })
          .then(response => {
            this.pokemons = response.data;
          })
          .catch(e => {
            console.log(e);
          });
    },
  },}

</script>

<template>

</template>

<style>

</style>