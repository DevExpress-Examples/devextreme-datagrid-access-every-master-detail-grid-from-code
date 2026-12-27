<script setup lang="ts">
import { computed, ref } from 'vue';
import DxButton from 'devextreme-vue/button';
import { DxDataGrid, DxColumn } from 'devextreme-vue/data-grid';
import { tasks } from '../data';

const props = defineProps({
  employeeId: {
    type: Number,
    required: true,
  },
});
const dataGridRef = ref<InstanceType<typeof DxDataGrid>>();
const employeeTasks = computed(() => tasks.filter((task) => task.EmployeeID === props.employeeId));
function focusFirstRow(): void {
  dataGridRef.value?.instance?.option('focusedRowIndex', 0);
}
</script>
<template>
  <DxButton
    class="focus-button"
    text="Focus row"
    @click="focusFirstRow"
  />
  <DxDataGrid
    ref="dataGridRef"
    :data-source="employeeTasks"
    key-expr="ID"
    :focused-row-enabled="true"
    :show-borders="true"
  >
    <DxColumn data-field="Subject"/>
    <DxColumn data-field="StartDate"/>
    <DxColumn data-field="DueDate"/>
    <DxColumn data-field="Priority"/>
  </DxDataGrid>
</template>
<style scoped>
.focus-button {
  margin-bottom: 10px;
}
</style>
