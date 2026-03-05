<script setup></script>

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

    <div class="grid">
      <CourseCard
        v-for="c in filteredCourses"
        :key="c.id"
        :course="c"
        @open="selected = c"
      />
    </div>
  </div>
</template>
