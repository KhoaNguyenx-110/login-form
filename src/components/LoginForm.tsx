import React, { useState } from 'react'

interface LoginFormProps {
  onSwitchToRegister: () => void
  onTwoFactor?: (identifier: string) => void
}

const LoginForm: React.FC<LoginFormProps> = ({ onSwitchToRegister, onTwoFactor }) => {
  const [loginInput, setLoginInput] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{ [key: string]: string }>({})

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: { [key: string]: string } = {}

    if (!loginInput.trim()) {
      newErrors.loginInput = 'Username, email hoặc số điện thoại không được để trống'
    }

    if (!password.trim()) {
      newErrors.password = 'Mật khẩu không được để trống'
    } else if (password.length < 6) {
      newErrors.password = 'Mật khẩu phải có ít nhất 6 ký tự'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    // TODO: Gửi dữ liệu đến backend
    console.log('Login attempt:', { loginInput, password })
    // For now, trigger 2FA flow in the app (front-end only)
    if (onTwoFactor) {
      onTwoFactor(loginInput)
    }
    // clear password for security
    setPassword('')
    setErrors({})
  }

  const handleGmailLogin = () => {
    // TODO: Xử lý đăng nhập bằng Gmail
    alert('Tính năng đăng nhập bằng Gmail sẽ được phát triển')
  }

  const handleInputChange = (field: string, value: string) => {
    if (field === 'loginInput') setLoginInput(value)
    if (field === 'password') setPassword(value)
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' })
    }
  }

  return (
    <div className="form-container">
      <h1>Đăng Nhập</h1>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="loginInput">Username, Email hoặc Số Điện Thoại</label>
          <input
            type="text"
            id="loginInput"
            placeholder="Nhập username, email hoặc số điện thoại"
            value={loginInput}
            onChange={(e) => handleInputChange('loginInput', e.target.value)}
          />
          {errors.loginInput && <div className="error-message">{errors.loginInput}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="password">Mật Khẩu</label>
          <input
            type="password"
            id="password"
            placeholder="Nhập mật khẩu"
            value={password}
            onChange={(e) => handleInputChange('password', e.target.value)}
          />
          {errors.password && <div className="error-message">{errors.password}</div>}
        </div>

        <button type="submit" className="submit-btn">Đăng Nhập</button>
      </form>

      <div className="divider">
        <span>hoặc</span>
      </div>

      <button className="google-btn" onClick={handleGmailLogin}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        Đăng Nhập với Gmail
      </button>

      <div className="form-footer">
        Chưa có tài khoản?
        <a onClick={onSwitchToRegister}>Đăng Ký</a>
      </div>
    </div>
  )
}

export default LoginForm

