import React, { useEffect, useState } from 'react'

interface TwoFactorProps {
  identifier: string
  onVerified: () => void
  onCancel: () => void
}

const TwoFactor: React.FC<TwoFactorProps> = ({ identifier, onVerified, onCancel }) => {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [resendCooldown, setResendCooldown] = useState(30)

  useEffect(() => {
    let t: number | undefined
    if (resendCooldown > 0) {
      t = window.setTimeout(() => setResendCooldown(resendCooldown - 1), 1000)
    }
    return () => { if (t) clearTimeout(t) }
  }, [resendCooldown])

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    // Front-end mock: accept '123456' as valid code
    if (code.trim() === '123456') {
      onVerified()
    } else {
      setError('Mã xác thực không đúng. Vui lòng kiểm tra lại.')
    }
  }

  const handleResend = () => {
    setError('')
    setResendCooldown(30)
    // In real app: call API to resend code
    alert(`Mã xác thực đã được gửi lại tới ${identifier} (giả lập)`)
  }

  return (
    <div className="form-container">
      <h2>Xác Thực 2 Yếu Tố</h2>

      <div className="form-body">
        <p style={{ color: '#ccc', marginBottom: 8 }}>
          Nhập mã 6 chữ số đã được gửi đến bạn
        </p>

        <form onSubmit={handleVerify}>
          <div className="form-group">
            <label htmlFor="tfacode">Mã Xác Thực</label>
            <input
              id="tfacode"
              type="text"
              placeholder="123456"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            {error && <div className="error-message">{error}</div>}
          </div>

          <button type="submit" className="submit-btn">Xác Nhận</button>
        </form>

        

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
          <button className="google-btn" onClick={onCancel} style={{ padding: '8px 12px' }}>
            Hủy
          </button>
          <button
            className="google-btn"
            onClick={handleResend}
            disabled={resendCooldown > 0}
            style={{ padding: '8px 12px' }}
          >
            {resendCooldown > 0 ? `Gửi lại (${resendCooldown}s)` : 'Gửi lại mã'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default TwoFactor
