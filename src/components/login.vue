<script>
export default {
  data() {
    return {
      msg: '',
      password: '',
      email: '',
      loggedin: false,
    }
  },
  methods: {
    login() {
      const options = {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          password: this.password,
          email: this.email
        })
      };

      fetch('http://127.0.0.1:3001/login', options)
          .then(res => res.json())
          .then(response => {
            this.msg = response.message;
            this.loggedin = true;
            localStorage.setItem('token', response.token);
          })
          .catch(e => {
            console.log(e);
            this.msg = 'Error!';
          });
    }
  },
  mounted() {
    if (localStorage.getItem('token')) {
      fetch('http://127.0.0.1:3001/checkauth', {method: 'POST', headers: {'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}`}})
          .then(res => res.json())
          .then(response => {
            this.loggedin = true;
            this.msg = 'U bent ingelogd!';
          }).catch(e => {
            localStorage.clear();
          });
    }
  }
}
</script>

<template>
  <div>
    <div v-if="msg">{{ msg }}</div>

    <div v-if="!loggedin">
      <label>Email</label>
      <input type="text" v-model="email"><br><br>

      <label>Password</label>
      <input type="password" v-model="password"><br><br>

      <button @click="login">login</button>
    </div>
  </div>
</template>

<style>

</style>