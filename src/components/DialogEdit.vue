<template>
  <!-- v-model:是否显示 Dialog框   -->
    <el-dialog v-model="dialogVisible" :title="'确定删除对话?'" width="30%">
        <!-- 显示警告文本 -->
        <div class="delete-warning">
            <span>删除后，聊天记录将不可恢复。</span>
        </div>
        <!-- 下面按钮 -->
        <template #footer>
            <span class="dialog-footer">
                <el-button @click="handleCancel">取消</el-button>
                <!--:type="'danger'" 红色按钮  -->
                <el-button type='danger' @click="handleConfirm">删除</el-button>
            </span>
        </template>
    </el-dialog>
</template>
<script setup>
import { ref } from 'vue';
import { useChatStore } from '@/stores/chat'
const chatStore = useChatStore()
const dialogVisible = ref(false)
const currentConversationId=ref(null)

// 打开对话框
const openDialog = (conversationId) => {
  currentConversationId.value = conversationId
  dialogVisible.value = true
}
// 取消操作
const handleCancel = () => {
  dialogVisible.value = false
}
const handleConfirm = ()=>{
    if(currentConversationId.value){
        chatStore.deleteConversation(currentConversationId.value)
        dialogVisible.value = false
    }
}
// 导出方法供父组件调用
defineExpose({
  openDialog,
})
</script>