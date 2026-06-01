import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Chat from './components/Chat'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Android Cyborg Transformers</h1>
          <p>
            영화 트랜스포머를 모티브로 한 안드로이드 사이보그 구현 플랫폼
          </p>
        </div>
        
        <div id="chat" style={{ width: '100%', maxWidth: '800px', margin: '20px 0' }}>
          <h2>Agent Chatbot</h2>
          <Chat />
        </div>

        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          저장된 설계 수: {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="results">
        <h2>구현 결과</h2>
        <div className="results-grid">
          {[
            { title: '전신 구조', desc: '안드로이드와 사이보그가 조화된 전체 골격 설계' },
            { title: '세부 구조', desc: '인공 장기 및 로봇 부품의 상세 레이아웃' },
            { title: '파일 확보', desc: 'Google Drive를 통한 설계 데이터 백업' },
            { title: '개별 표본', desc: '각 부품별 3D 모델 및 기술 사양' },
            { title: '인쇄 표본', desc: '3D 프린팅을 위한 최적화된 출력 데이터' },
            { title: '조립 구조', desc: '부품 간 체결 방식 및 조립 가이드' },
            { title: '요청 내용', desc: '사용자 피드백 및 설계 변경 이력 관리' },
          ].map((item) => (
            <div key={item.title} className="result-card">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>플랫폼 구성</h2>
          <p>안드로이드 사이보그 구현을 위한 핵심 요소</p>
          <ul>
            <li>
              <a href="#structure">전신/세부 구조</a>
            </li>
            <li>
              <a href="#files">파일 확보</a>
            </li>
            <li>
              <a href="#samples">개별/인쇄 표본</a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>커뮤니티 및 도구</h2>
          <p>Agent Chatbot과 함께하는 설계</p>
          <ul>
            <li>
              <a href="#chat">Agent Chat</a>
            </li>
            <li>
              <a href="#docs-system">문서 작성</a>
            </li>
            <li>
              <a href="#assembly">조립 구조</a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
