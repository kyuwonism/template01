<template>
  <div class="page-title q-pb-sm q-mb-xl row items-center">
    <h3 class="text-h5 q-ma-none">
      {{ props.title }}
    </h3>
    <p v-if="props.subtitle" class="subtitle text-grey-7 q-ma-md">{{ props.subtitle }}</p>
    <q-space />
    <q-btn v-if="props.submitFl" color="red" label="저장" />
  </div>
</template>

<script setup lang="ts">
interface Props {
  title: string;
  subtitle?: string;
  submitFl?: boolean;
}
const props = defineProps<Props>();
</script>

<style lang="scss" scoped>
.page-title {
  border-bottom: 2px solid #888888;
}
</style>
