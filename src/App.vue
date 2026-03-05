<template>
  <div class="page">
    <header class="header">
      <h1>Course Search</h1>
      <p class="sub">Vue 3 demo: search + filter + modal (props/emits) + computed/watch</p>
    </header>

    <FiltersBar
      v-model:keyword="keyword"
      v-model:faculty="faculty"
      :faculties="faculties"
      @clear="clearAll"
    />

    <div
      v-if="loading"
      class="state"
    >
      Loading courses...
    </div>
    <div
      v-else-if="error"
      class="state error"
    >
      {{ error }}
    </div>

    <div
      v-else
      class="results"
    >
      <div class="meta">
        <span>Showing {{ filteredCourses.length }} courses</span>
      </div>
    </div>

    <div
      v-if="filteredCourses.length === 0"
      class="state"
    >
      No matching courses.
    </div>

    <div class="grid">
      <CourseCard
        v-for="c in filteredCourses"
        :key="c.id"
        :course="c"
        @open="selected = c"
      />
    </div>
  </div>

  <CourseModal
    v-if="selected"
    :course="selected"
    @close="selected = null"
  />
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { fetchCourses } from "./api/coursesApi";

import FiltersBar from "./components/FiltersBar.vue";
import CourseCard from "./components/CourseCard.vue";
import CourseModal from "./components/CourseModal.vue";

const loading = ref(false);
const error = ref("");
const allCourses = ref([]);

const keyword = ref("");
const faculty = ref("All");
const selected = ref(null);

onMounted(async () => {
  loading.value = true;
  error.value = "";
  try {
    allCourses.value = await fetchCourses();
  } catch (e) {
    error.value = "Failed to load courese.";
  } finally {
    loading.value = false;
  }
});

const faculties = computed(() => {
  const set = new Set(allCourses.value.map((c) => c.faculty));
  return ["All", ...Array.from(set).sort()];
});

const filteredCourses = computed(() => {
  const kw = keyword.value.trim().toLowerCase();
  return allCourses.value.filter((c) => {
    const matchesKw = !kw || c.title.toLowerCase().includes(kw) || c.code.toLowerCase().includes(kw);

    const matchesFaculty = faculty.value === "All" || c.faculty === faculty.value;

    return matchesKw && matchesFaculty;
  });
});

watch([keyword, faculty], () => {
  selected.value = null;
});

function clearAll() {
  keyword.value = "";
  faculty.value = "All";
}
</script>

<style scoped>
.page {
  max-width: 980px;
  margin: 24px auto;
  padding: 0 16px;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial;
}
.header {
  margin-bottom: 16px;
}
h1 {
  margin: 0;
}
.sub {
  margin: 6px 0 0;
  opacity: 0.75;
}
.results {
  margin-top: 16px;
}
.meta {
  margin: 10px 0;
  opacity: 0.8;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 12px;
}
.state {
  padding: 14px;
  border: 1px solid #ddd;
  border-radius: 10px;
  margin-top: 12px;
}
.error {
  border-color: #ffb3b3;
}
</style>
