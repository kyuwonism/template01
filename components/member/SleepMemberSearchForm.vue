<template>
  <div class="search-form">
    <q-form class="q-gutter-md">
      <div class="item-title">휴면회원검색</div>

      <table class="table-cols table">
        <colgroup>
          <col class="width-md" />
        </colgroup>
        <tbody>
          <tr>
            <th>검색어</th>
            <td>
              <div class="item-inline">
                <q-select
                  class="width-md"
                  name="searchKey"
                  v-model="searchKey"
                  :options="searchKeyOptions"
                  :options-dense="true"
                  outlined
                  dense
                />
                <q-input class="width-md q-pl-sm" v-model="keyword" name="keyword" outlined dense />
              </div>
            </td>
          </tr>
          <tr>
            <th>휴면전환일</th>
            <td>
              <div class="item-inline items-center">
                <q-input v-model="sleepDate" type="date" outlined dense />
                <div class="q-px-sm">~</div>
                <q-input v-model="sleepDate" type="date" outlined dense />
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <div class="search-btn-box center">
        <q-btn label="검색" color="black" />
      </div>
    </q-form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const searchKey = ref('통합검색');
const searchKeyOptions = ref(['통합검색', '회원 이름', '회원 아이디']);
const keyword = ref('');
</script>

<style scoped></style>
