<script>
export default {
  data() {
    return {
      msg: '',
      username: '',
      password: '',
      email: '',
    }
  },
  methods: {
    register() {
      const options = {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: this.username,
          password: this.password,
          email: this.email
        })
      };

      fetch('http://127.0.0.1:3001/register', options)
          .then(res => res.json())
          .then(response => {
            this.msg = response.message;
          })
          .catch(e => {
            console.log(e);
            this.msg = 'Error!';
          });
    }
  }
}
</script>

<template>
  <div>
    <div v-if="msg">{{ msg }}</div>

    <label>Email</label>
    <input type="text" v-model="email"><br><br>

    <label>Password</label>
    <input type="password" v-model="password"><br><br>

    <label>Username</label>
    <input type="text" v-model="username"><br><br>

    <button @click="register">Register</button>
  </div>
</template>

<style>

</style>
