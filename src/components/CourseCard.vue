<template>
  <div class="card" @click="$emit('open')">
    <div class="code>">{{ course.code }}</div>
    <div class="title>">{{ course.title }}</div>
    <div class="mete>">{{ course.faculty }} . {{ course.level }} . {{ course.credits }} pts</div>
  </div>
</template>

<script setup>
defineProps({ course: Object });
defineEmits(["open"]);
</script>

<style scoped>
.card {
  border: 1px soild #ddd;
  border-radius: 12px;
  padding: 12px;
  cursor: pointer;
}

.code {
  font-weight: 700
}

.title {
  margin-top: 60 px
}

.meta {
  margin-top: 10px;
  opacity: .75;
  font-size: 14px
}
</style>
