<template>
  <q-page padding>
    <AdminPageTitle :title="pageTitle" :submit-fl="true" />

    <q-form class="q-gutter-md form-control" @submit="onSubmit" @reset="onReset">
      <div class="item-title">기본항목</div>

      <table class="table-cols table">
        <colgroup>
          <col class="width-md" />
        </colgroup>
        <tbody>
          <tr>
            <th>아이디</th>
            <td>
              <div class="item-inline">
                <q-checkbox v-model="idUse" disable color="red" label="사용" size="xs" />
                <q-checkbox v-model="idRequire" disable color="red" label="필수" size="xs" />
              </div>
            </td>
          </tr>
          <tr>
            <th>이름</th>
            <td>
              <div class="item-inline">
                <q-checkbox v-model="idUse" disable color="red" label="사용" size="xs" />
                <q-checkbox v-model="idRequire" disable color="red" label="필수" size="xs" />
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </q-form>
  </q-page>
</template>

<script lang="ts" setup>
import { ref } from 'vue';

const route = useRoute();
const pageTitle = (route.meta?.title as string) ?? '회원가입 항목관리';

const idUse = ref(true);
const idRequire = ref(true);
</script>

<style></style>
