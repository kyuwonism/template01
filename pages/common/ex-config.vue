<template>
  <q-page padding>
    <AdminPageTitle
      :title="pageTitle"
      subtitle="회원들 활동에 의한 경험치 지급을 설정합니다."
      submit-fl="true"
    />
    <q-form class="q-gutter-md form-control" @submit="onSUbmit" @reset="onReset">
      <div class="item-title form-toggle">
        로그인 보상
        <div class="item-toggle-box">
          <q-toggle v-model="loginAwardUseFl" size="sm" label="사용여부" />
        </div>
      </div>
      <table v-if="loginAwardUseFl" class="table-cols table">
        <colgroup>
          <col class="width-md" />
          <col />
          <col class="width-md" />
        </colgroup>
        <tbody>
          <tr>
            <th>지급 경험치</th>
            <td>
              <div class="item-inline">
                <q-input v-model="loginPoint" class="width-2xs" outlined dense />
                <div class="q-pt-sm q-pl-sm">POINT</div>
              </div>
            </td>

            <th>지급간견</th>
            <td>
              <div class="item-inline">
                <q-input v-model="awardInterval" type="number" class="width-2xs" outlined dense />
                <div class="q-pt-sm q-pl-sm">시간</div>
              </div>
              <div class="input-hint">
                <q-icon name="help" size="18px" />
                <span class="input-hint-text">
                  설정한 시간 간격으로 지급합니다. 24일 경우 마지막 로그인 이후 24시간 이후여야만
                  로그인 시 지급하는 방식입니다.
                </span>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <div class="item-title form-toggle">
        게시글 작성 보상
        <div class="item-toggle-box">
          <q-toggle v-model="boardAwardUseFl" size="sm" label="사용여부" />
        </div>
      </div>
      <table v-if="boardAwardUseFl" class="table-cols table">
        <colgroup>
          <col class="width-md" />
          <col />
          <col class="width-md" />
          <col />
          <col class="width-md" />
        </colgroup>
        <tbody>
          <tr>
            <th>지급 포인트</th>
            <td>
              <div class="item-inline">
                <q-input v-model="boardPoint" class="width-2xs" outlined dense />
                <div class="q-pt-sm q-pl-sm">POINT</div>
              </div>
            </td>

            <th>지급간견</th>
            <td colspan="3">
              <div class="item-inline">
                <q-input
                  v-model="boardAwardInterval"
                  type="number"
                  class="width-2xs"
                  outlined
                  dense
                />
                <div class="q-pt-sm q-pl-sm">분</div>
              </div>
              <div class="input-hint">
                <q-icon name="help" size="18px" />
                <span class="input-hint-text">
                  설정한 분 간격으로 지급합니다. 5일 경우 마지막 글을 작성 후 5분이 지난 게시물에
                  대해서만 경험치를 지급하는 방식입니다.
                </span>
              </div>
            </td>
          </tr>

          <tr>
            <th>댓글 지급 포인트</th>
            <td>
              <div class="item-inline">
                <q-input v-model="boardReplyPoint" class="width-2xs" outlined dense />
                <div class="q-pt-sm q-pl-sm">POINT</div>
              </div>
            </td>

            <th>지급간견</th>
            <td colspan="3">
              <div class="item-inline">
                <q-input
                  v-model="boardAwardInterval"
                  type="number"
                  class="width-2xs"
                  outlined
                  dense
                />
                <div class="q-pt-sm q-pl-sm">분</div>
              </div>
              <div class="input-hint">
                <q-icon name="help" size="18px" />
                <span class="input-hint-text">
                  설정한 분 간격으로 지급합니다. 5일 경우 마지막 글을 작성 후 5분이 지난 게시물에
                  대해서만 경험치를 지급하는 방식입니다.
                </span>
              </div>
            </td>
          </tr>
          <tr>
            <th>게시글 추천 포인트</th>
            <td>
              <div class="item-inline">
                <q-input v-model="boardUpPoint" class="width-2xs" outlined dense />
                <div class="q-pt-sm q-pl-sm">POINT</div>
              </div>
            </td>

            <th>
              게시글 비추천 <br />
              차감 포인트
            </th>
            <td>
              <div class="item-inline">
                <q-input v-model="boardDownPoint" class="width-2xs" outlined dense />
                <div class="q-pt-sm q-pl-sm">POINT</div>
              </div>
            </td>

            <th>
              게시글 신고로 인한 <br />
              삭제 차감 포인트
            </th>
            <td>
              <div class="item-inline">
                <q-input v-model="boardReportDeletePoint" class="width-2xs" outlined dense />
                <div class="q-pt-sm q-pl-sm">POINT</div>
              </div>
            </td>
          </tr>

          <tr>
            <th>댓글 추천 포인트</th>
            <td>
              <div class="item-inline">
                <q-input v-model="boardReplyUpPoint" class="width-2xs" outlined dense />
                <div class="q-pt-sm q-pl-sm">POINT</div>
              </div>
            </td>

            <th>
              댓글 비추천 <br />
              차감 포인트
            </th>
            <td>
              <div class="item-inline">
                <q-input v-model="boardReplyDownPoint" class="width-2xs" outlined dense />
                <div class="q-pt-sm q-pl-sm">POINT</div>
              </div>
            </td>

            <th>댓글 신고로인한<br />삭제 차감 포인트</th>
            <td>
              <div class="item-inline">
                <q-input v-model="boardReplyReportDeletePoint" class="width-2xs" outlined dense />
                <div class="q-pt-sm q-pl-sm">POINT</div>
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
import { useRoute } from 'vue-router';

const route = useRoute();
const pageTitle = (route.meta?.title as string) ?? '경험치 지급 설정';
const loginAwardUseFl = ref(true);
const boardAwardUseFl = ref(true);
</script>

<style scoped></style>
