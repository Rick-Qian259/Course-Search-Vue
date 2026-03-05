<template>
  <div class="bar">
    <input
      class="bar"
      type="text"
      placeholder="Search by course code or title..."
      :value="keyword"
      @input="$emit('update:keyword', $event.target.value)"
    />

    <select
      class="select"
      :value="faculty"
      @change="$emit('update:faculty', $event.target.value)"
    >
      <option
        v-for="f in faculties"
        :key="f"
        :value="f"
      >
        {{ f }}
      </option>
    </select>

    <button
      class="btn"
      @click="$emit('clear')"
    >
      Clear
    </button>
  </div>
</template>

<script setup>
defineProps({
  keyword: String,
  faculty: String,
  faculties: { type: Array, default: () => ["All"] },
});
defineEmits(["update:keyword", "update:faculty", "clear"]);
</script>

<style scoped>
.bar {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
}
.input {
  flex: 1;
  min-width: 220px;
  padding: 10px 12 px;
  border: 1px solid #ccc;
  border-radius: 10px;
}
.select {
  padding: 10px 12px;
  border: 1px solid #ccc;
  border-radius: 10px;
}
.btn {
  padding: 10px 12px;
  border: 1px solid #ccc;
  border-radius: 10px;
  background: white;
  cursor: pointer;
}
</style>
