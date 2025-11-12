<template>
  <div class="search-form">
    <table class="table-cols table">
      <colgroup>
        <col class="width-md" />
        <col class="width-2xl" />
        <col class="width-md" />
      </colgroup>
      <tbody>
        <tr>
          <th>검색어</th>
          <td colspan="4">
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
          <th>회원진영</th>
          <td>
            <q-radio
              label="전체"
              v-model="alignmentType"
              name="alignmentType"
              val="all"
              color="red"
              size="xs"
            />
            <q-radio
              label="진보"
              v-model="alignmentType"
              name="alignmentType"
              val="prog"
              color="red"
              size="xs"
            />
            <q-radio
              label="보수"
              v-model="alignmentType"
              name="alignmentType"
              val="cons"
              color="red"
              size="xs"
            />
            <q-radio
              label="중도"
              v-model="alignmentType"
              name="alignmentType"
              val="midd"
              color="red"
              size="xs"
            />
          </td>

          <th>가입승인</th>
          <td>
            <q-radio
              label="전체"
              v-model="memberAppFl"
              name="memberAppFl"
              val="a"
              color="red"
              size="xs"
            />
            <q-radio
              label="승인"
              v-model="memberAppFl"
              name="memberAppFl"
              val="y"
              color="red"
              size="xs"
            />

            <q-radio
              label="미승인"
              v-model="memberAppFl"
              name="memberAppFl"
              val="y"
              color="red"
              size="xs"
            />
          </td>
        </tr>
        <tr>
          <th>가입일</th>
          <td>
            <div class="item-inline items-center">
              <q-input v-model="entryDateStart" type="date" outlined dense />
              <div class="q-px-sm">~</div>
              <q-input v-model="entryDateEnd" type="date" outlined dense />
            </div>
          </td>
          <th>성별</th>
          <td>
            <q-radio v-model="genderFl" label="전체" val="a" color="red" size="xs" />
            <q-radio v-model="genderFl" label="남자" val="m" color="red" size="xs" />
            <q-radio v-model="genderFl" label="여자" val="w" color="red" size="xs" />
          </td>
        </tr>
      </tbody>
    </table>
    <div class="search-btn-box center">
      <q-btn label="검색" color="black" @click="onSearch" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useMembers } from '~/composables/useMembers';

const searchKey = ref('통합검색');
const searchKeyOptions = ref(['통합검색', '회원 이름', '회원 아이디']);
const keyword = ref('');
const alignmentType = ref('all');
const memberAppFl = ref('a');
const genderFl = ref('a');
const entryDateStart = ref('');
const entryDateEnd = ref('');
const { fetchMembers } = useMembers();

const searchFormStyle = () => {
  return { minHeight: 'unset' };
};

const onSearch = () => {
  // 지금은 단순히 fetch만 호출 (추후 keyword를 API 파라미터로 전달)
  fetchMembers();
};
</script>

<style scoped></style>
