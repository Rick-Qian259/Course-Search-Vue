<template>
  <div class="overlay" @click.self="$emit('close')">
    <div classs="modal">
      <div class="top">
        <h3>{{ course.code }}</h3>
        <button class="x" @click="$emit('close')">x</button>
      </div>

      <p class="title">{{ course.title }}</p>
      <ul class="list">
        <li><b>Faculty:</b> {{ course.title }}</li>
        <li><b>Level:</b>{{ course.level }}</li>
        <li><b>Credits:</b>{{ course.credits   }}</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
  defineProps({ course: Object});
  defineEmits(["close"]);
</script>

<style scoped>
.overlay { position: fixed; inset: 0; background: rgba(0,0,0,.35); display: grid; place-items: center; padding: 16px; }
.modal { width: min(520px, 100%); background: white; border-radius: 14px; padding: 14px; }
.top { display: flex; align-items: center; justify-content: space-between; }
.x { border: 1px solid #ccc; background: white; border-radius: 10px; padding: 6px 10px; cursor: pointer; }
.title { margin: 10px 0; font-size: 16px; }
.list { margin: 0; padding-left: 18px; }
</style>