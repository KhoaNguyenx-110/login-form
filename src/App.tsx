import { useState } from 'react'
import './App.css'
import LoginForm from './components/LoginForm'
import RegisterForm from './components/RegisterForm'
import TwoFactor from './components/TwoFactor'

function App() {
  const [currentPage, setCurrentPage] = useState<'login' | 'register' | 'twofactor' | 'authenticated'>('login')
  const [twoFactorIdentifier, setTwoFactorIdentifier] = useState<string | null>(null)

  return (
    <div className="app-container">
      {currentPage === 'login' ? (
        <LoginForm
          onSwitchToRegister={() => setCurrentPage('register')}
          onTwoFactor={(id: string) => { setTwoFactorIdentifier(id); setCurrentPage('twofactor') }}
        />
      ) : currentPage === 'register' ? (
        <RegisterForm onSwitchToLogin={() => setCurrentPage('login')} />
      ) : currentPage === 'twofactor' && twoFactorIdentifier ? (
        <TwoFactor
          identifier={twoFactorIdentifier}
          onVerified={() => setCurrentPage('authenticated')}
          onCancel={() => { setTwoFactorIdentifier(null); setCurrentPage('login') }}
        />
      ) : (
        <div className="form-container">
          <h2>Đã xác thực</h2>
          <div className="form-body">
            <p className="success-message">Bạn đã đăng nhập thành công (giả lập).</p>
            <div style={{ marginTop: 12 }}>
              <button className="submit-btn" onClick={() => setCurrentPage('login')}>Quay về</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
