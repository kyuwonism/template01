<template>
  <div class="search-form">
    <q-form class="q-gutter-md">
      <div class="item-title">탈퇴회원검색</div>
      <table class="table-cols table">
        <colgroup>
          <col class="width-md" />
          <col class="width-3xl" />
          <col class="width-md" />
        </colgroup>
        <tbody>
          <tr>
            <th>회원 아이디</th>
            <td colspan="3">
              <q-input class="width-md q-pl-sm" v-model="memberId" name="memberId" dense outlined />
            </td>
          </tr>
          <tr>
            <th>탈퇴일</th>
            <td>
              <div class="item-inline items-center">
                <q-input v-model="cancelDate" type="date" outlined dense />
                <div class="q-px-sm">~</div>
                <q-input v-model="cancelDate" type="date" outlined dense />
              </div>
            </td>

            <th>탈퇴유형</th>
            <td>
              <q-radio v-model="cancelType" label="전체" val="all" color="red" size="xs" />
              <q-radio v-model="cancelType" label="유저" val="self" color="red" size="xs" />
              <q-radio v-model="cancelType" label="관리자" val="admin" color="red" size="xs" />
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

const cancelType = ref('all');
</script>

<style scoped></style>
