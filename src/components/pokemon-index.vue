<script>
export default {
  data() {
    return {
      pokemons: [],
      errormsg: '',
    }
  },
  methods: {
    async loadAll() {
      await fetch('http://127.0.0.1:3001/pokemons', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      })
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
            console.log(28, e);
          });
    },
    search(event) {
      const name = event.target.value;
      fetch('http://127.0.0.1:3001/pokemons/search/' + name) // /pokemons/search/bul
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
    }
  },
  mounted() {
    this.loadAll();
  },
}

</script>

<template>
  <form action="">
    <label for="name">Name Pokemon</label>
    <input type="text" id="name" name="name" @keyup="search"><br><br>
  </form>

  <ul v-if="!errormsg">
    <li v-for="pokemon in pokemons" :key="pokemon.id">
      <router-link :to="'pokemon/' + pokemon.id">{{ pokemon.name }}</router-link>
    </li>
  </ul>
  <div v-if="errormsg">
    {{ errormsg}}
  </div>

</template>

<style scoped>

</style>