import { useSettingStore } from "@/stores/settings";

export const createChatCompletion = async (messages) => {
    const settingStore = useSettingStore();
    
    // 使用 fetch API 调用后端接口
    const response = await fetch('http://localhost:3001/api/chat', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            messages,
            // 发送前端配置的参数，以便后端将来可能支持动态配置
            model: settingStore.settings.model,
            stream: settingStore.settings.stream,
            temperature: settingStore.settings.temperature,
            max_tokens: settingStore.settings.maxTokens,
            top_p: settingStore.settings.topP,
            top_k: settingStore.settings.topK,
        })
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API request failed with status ${response.status}: ${errorText}`);
    }

    return response;
}
