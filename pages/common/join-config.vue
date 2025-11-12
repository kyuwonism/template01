<template>
  <q-page padding>
    <AdminPageTitle :title="pageTitle" :submit-fl="true" />

    <q-form class="q-gutter-md form-control" @submit="onSubmit" @reset="onReset">
      <div class="item-title">가입설정</div>
      <table class="table-cols table">
        <colgroup>
          <col class="width-md" />
        </colgroup>
        <tbody>
          <tr>
            <th>가입설정</th>
            <td>
              <div class="item-inline">
                <q-radio v-model="appUseFl" val="n" color="red" label="승인없이 가입" size="xs" />
                <q-radio v-model="appUseFl" val="y" color="red" label="승인 후 가입" size="xs" />
              </div>
            </td>
          </tr>
          <tr>
            <th>가입연령제한</th>
            <td>
              <div>
                <q-radio v-model="joinAgeLimit" val="n" color="red" label="제한없음" size="xs" />
              </div>
              <div>
                <q-radio v-model="joinAgeLimit" val="y" color="red" label="제한" size="xs" />
                <q-item v-if="joinAgeLimit == 'y'" class="form-inline">
                  <q-select
                    v-model="searchKey"
                    outlined
                    dense
                    :options="searchKeyOptions"
                    :options-dense="true"
                    class="col-3"
                  />
                  <div>세 미만인 경우 제한</div>
                </q-item>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <div class="item-title">탈퇴 후 재가입 설정</div>
      <table class="table-cols table">
        <colgroup>
          <col class="width-md" />
        </colgroup>
        <tr>
          <th>재가입 기간설정</th>
          <td>
            <div>
              <q-radio v-model="reJoinFl" val="y" color="red" label="사용" size="xs" />
              <q-item v-if="reJoinFl === 'y'" class="row items-center">
                <span class="q-pr-sm">탈퇴 후 </span>
                <q-input v-model="reJoinDay" outlined dense />
                <span class="q-pl-sm">일 후 가입가능</span>
              </q-item>
            </div>
            <q-radio v-model="reJoinFl" val="n" color="red" label="사용안함" size="xs" />
          </td>
        </tr>
      </table>

      <div class="item-title">가입 불가 회원 아이디</div>
      <table class="table-cols table">
        <colgroup>
          <col class="width-md" />
        </colgroup>
        <tbody>
          <tr>
            <th>가입 불가 아이디</th>
            <td>
              <div class="q-pa-sm">
                <q-input
                  v-model="impossibleId"
                  type="textarea"
                  hint="가입할 수 없는 회원 아이디를 ',' 기준으로 묶어주세요."
                  outlined
                />
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </q-form>
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const route = useRoute();
const pageTitle = (route.meta?.title as string) ?? '회원가입 정책관리';

const appUseFl = ref('n');
const joinAgeLimit = ref('n');
const reJoinFl = ref('');
const reJoinDay = ref(3);
const impossibleId = ref('');
const searchKey = ref('14');
const searchKeyOptions = ref(['14', '19']);
</script>
<style scoped></style>
