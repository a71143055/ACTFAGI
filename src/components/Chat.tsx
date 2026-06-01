import { useState } from 'react'

interface Message {
  role: 'user' | 'agent';
  content: string;
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'agent', content: '안녕하세요! 안드로이드 사이보그 설계를 도와드릴 Agent입니다. 어떤 부분을 구현하고 싶으신가요?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessages: Message[] = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput('');

    // Simulate agent response
    setTimeout(() => {
      setMessages([...newMessages, { role: 'agent', content: `'${input}'에 대한 정보를 분석하고 있습니다. 골격 구조에 반영할까요?` }]);
    }, 1000);
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        {messages.map((m, i) => (
          <div key={i} className={`message ${m.role}`}>
            <span className="sender">{m.role === 'agent' ? '🤖 Agent' : '👤 나'}</span>
            <p>{m.content}</p>
          </div>
        ))}
      </div>
      <div className="chat-input">
        <input 
          type="text" 
          value={input} 
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="정보를 입력하세요..."
        />
        <button onClick={handleSend}>전송</button>
      </div>
    </div>
  );
}
