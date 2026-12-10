import RAGChatbot from './RAGChatbot'
import SampleDemo from './SampleDemo'

export default function App() {
  const localChat = import.meta.env.DEV && import.meta.env.VITE_ENABLE_LOCAL_N8N === 'true'
  return localChat ? <RAGChatbot /> : <SampleDemo />
}
