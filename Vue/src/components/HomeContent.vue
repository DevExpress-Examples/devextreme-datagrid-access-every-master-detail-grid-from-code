<script setup lang="ts">
import 'devextreme/dist/css/dx.fluent-next.blue.light.compact.css';
import { DxDataGrid, DxColumn, DxMasterDetail } from 'devextreme-vue/data-grid';
import DetailGrid from './DetailGrid.vue';
import { employees } from '../data';
</script>
<template>
  <DxDataGrid
    :data-source="employees"
    key-expr="ID"
    :show-borders="true"
  >
    <DxColumn data-field="FirstName"/>
    <DxColumn data-field="LastName"/>
    <DxColumn data-field="Position"/>
    <DxColumn data-field="State"/>
    <DxColumn data-field="BirthDate"/>
    <DxMasterDetail
      :enabled="true"
      template="detail"
    />
    <template #detail="{ data }">
      <DetailGrid :employee-id="data.key"/>
    </template>
  </DxDataGrid>
</template>
