<template>
  <q-page padding>
    <AdminPageTitle
      :title="pageTitle"
      subtitle="홈페이지의 기본 설정을 관리합니다."
      submit-fl="true"
    />
    <q-form class="q-gutter-md" @submit="onSUbmit" @reset="onReset">
      <div class="item-title">사이트 기본설정</div>

      <table class="table-cols table">
        <colgroup>
          <col class="width-md" />
          <col class="width-2xl" />
        </colgroup>
        <tbody>
          <tr>
            <th>상단 타이틀</th>
            <td>
              <q-input v-model="topTitle" outlined dense />
            </td>
            <th>파비콘</th>
            <td>
              <q-file v-model="faviconModel" outlined dense>
                <template #prepend>
                  <q-icon name="attach_file" />
                </template>
              </q-file>
            </td>
          </tr>
        </tbody>
      </table>

      <div class="item-title">회사 정보</div>
      <table class="table-cols table">
        <colgroup>
          <col class="width-md" />
          <col class="width-2xl" />
          <col class="width-md" />
        </colgroup>
        <tbody>
          <tr>
            <th>회사명</th>
            <td>
              <q-input v-model="companyName" class="width-xl" outlined dense />
            </td>
            <th>사업자등록번호</th>
            <td>
              <div class="row items-center">
                <div>
                  <q-input v-model="businessNo1" class="width-xs" outlined dense />
                </div>
                <div class="q-px-sm">-</div>
                <div>
                  <q-input v-model="businessNo2" class="width-xs" outlined dense />
                </div>
                <div class="q-px-sm">-</div>
                <div>
                  <q-input v-model="businessNo3" class="width-xs" outlined dense />
                </div>
              </div>
            </td>
          </tr>
          <tr>
            <th>대표자명</th>
            <td>
              <q-input v-model="ceoName" class="width-sm" outlined dense />
            </td>
            <th>대표 이메일</th>
            <td>
              <q-input v-model="ceoEmail" class="width-xl" outlined dense />
            </td>
          </tr>
          <tr>
            <th>주소</th>
            <td colspan="3">
              <div class="row q-mt-sm">
                <q-input v-model="zipCode" outlined dense class="width-md" readonly />
                <q-btn
                  label="우편번호찾기"
                  color="grey-7"
                  class="address-search-btn q-ml-sm col-auto"
                  style="height: 38px"
                />
              </div>
              <div class="row q-mt-sm q-mb-sm">
                <q-input v-model="address1" outlined dense placeholder="기본주소" class="col-3" />
                <!-- 상세 주소 -->
                <q-input
                  v-model="address2"
                  outlined
                  dense
                  placeholder="상세주소"
                  class="col-4 q-ml-xs"
                />
              </div>
            </td>
          </tr>
          <tr>
            <th>대표전화</th>
            <td>
              <q-input v-model="companyPhone" outlined dense />
            </td>

            <th>팩스번호</th>
            <td>
              <q-input v-model="companyFax" class="width-xl" outlined dense />
            </td>
          </tr>
        </tbody>
      </table>

      <div class="item-title">고객센터</div>
      <table class="table-cols table">
        <colgroup>
          <col class="width-md" />
          <col class="width-2xl" />
          <col class="width-md" />
        </colgroup>

        <tbody>
          <tr>
            <th>전화번호</th>
            <td>
              <q-input v-model="centerPhone" outlined dense />
            </td>
            <th>팩스번호</th>
            <td>
              <q-input v-model="centerFax" class="width-xl" outlined dense />
            </td>
          </tr>

          <tr>
            <th>이메일</th>
            <td colspan="3">
              <q-toggle v-model="sameEmail" label="대표이메일과 동일" />
              <q-input v-model="centerEmail" outlined dense />
            </td>
          </tr>
          <tr>
            <th>운영시간</th>
            <td colspan="3">
              <q-input v-model="centerTime" outlined type="textarea" />
            </td>
          </tr>
        </tbody>
      </table>
    </q-form>
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const pageTitle = (route.meta?.title as string) ?? '기본설정';
const faviconModel = ref(null);
const topTitle = ref('');
const companyName = ref('');
const businessNo1 = ref('');
const businessNo2 = ref('');
const businessNo3 = ref('');
const ceoName = ref('');
const ceoEmail = ref('');
const zipCode = ref('');
const address1 = ref('');
const address2 = ref('');
const companyPhone = ref('');
const companyFax = ref('');
const centerPhone = ref('');
const centerFax = ref('');
const centerEmail = ref('');
const sameEmail = ref(true);
</script>

<style scoped></style>
