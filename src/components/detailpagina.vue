<script>
export default {
  data() {
    return {
      pokemon: {},
      errormsg: '',
    }
  },
  methods: {
    catchPokemon() {

      fetch('http://127.0.0.1:3001/pokemons/user/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({pokemon_id: this.pokemon.id})
      })
          .then(res => res.json())
          .then(response => {
            console.log(response);
            this.msg = response.message;
            this.pokemon = response.pokemon;
          })
          .catch(e => {
            console.log(e);
            this.msg = 'Error!';
            this.reloadPokemon();
          })
          .catch(e => {
            console.log(e);
            this.msg = 'Error!';
          });
    },
    deletePokemon() {
      fetch('http://127.0.0.1:3001/pokemons/user/delete', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
    }
  },
  async mounted() {
      try {
        const res = await fetch('http://127.0.0.1:3001/pokemons/' + this.$route.params.id, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
        });
        if (!res.ok) throw new Error('Error!' + res.status);
        const response = await res.json();
        this.pokemon = response.data;
      } catch (e) {
        this.errormsg = 'Kon de Pokémon niet laden.';
      }
    }
  }


</script>

<template>
  <div v-if="pokemon">
    <p>{{ pokemon.id }} - {{ pokemon.name }}</p>
    <p v-if="pokemon.caught"> Deze Pokémon is al gevangen!</p>
    <p v-else>
      Nog niet gevangen.
      <button @click="catchPokemon">Vang!</button>
    </p>
  </div>
  <div>
    <button @click="deletePokemon">laat pokemon los</button>
  </div>
  <div>
    <button @click="deletePokemon"></button>
  </div>
  <div v-if="errormsg">
    <p>{{ errormsg }}</p>
  </div>
</template>