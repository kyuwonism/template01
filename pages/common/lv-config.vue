<template>
  <q-page padding>
    <AdminPageTitle
      :title="pageTitle"
      subtitle="레벨에 따른 이미지를 설정합니다."
      submit-fl="true"
    />

    <q-form class="q-gutter-md form-control" @submit="onSUbmit" @reset="onReset">
      <div class="admin-item">
        <q-list class="short-list" bordered>
          <q-item v-for="n in 100" :key="n" class="form-field w50 justify-center" clickable>
            <q-item-section class="col-1">
              <q-checkbox v-model="levelCheck[n]" :name="`levelCheck_${n}`" />
            </q-item-section>
            <q-item-section class="col-1 center"> 아이템 #{{ n }} </q-item-section>
            <q-item-section class="col-4">
              <q-file v-model="levelIcon[n]" :name="`levelIcon_${n}`" outlined dense>
                <template #prepend>
                  <q-icon name="attach_file" />
                </template>
              </q-file>
            </q-item-section>
            <q-item-section class="col-4">
              <q-input
                v-model="subLevelWords[n]"
                :name="`subLevelWords_${n}`"
                label="대체문구"
                outlined
                dense
              />
            </q-item-section>
          </q-item>
        </q-list>
      </div>
    </q-form>
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vue-router';

const COUNT = 100;
const route = useRoute();
const pageTitle = (route.meta?.title as string) ?? '레벨 설정';
const levelCheck = ref<boolean[]>(Array.from({ length: COUNT }, () => false));
const levelIcon = ref<(File | null)[]>(Array.from({ length: COUNT }, () => null));
const subLevelWords = ref<string[]>(Array.from({ length: COUNT }, () => ''));
</script>

<style scoped></style>
