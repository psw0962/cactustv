import { useEffect, useRef, useState } from 'react'
import { company } from '../data/content'

// 전송은 서버리스 함수(api/contact.js)가 처리합니다.
const ENDPOINT = '/api/contact'
const TIMEOUT_MS = 15000

const FAILURES = {
  offline: '인터넷 연결이 끊겨 있습니다. 연결을 확인한 뒤 다시 보내 주세요.',
  timeout: '응답이 지연되어 전송 여부를 확인할 수 없습니다. 잠시 후 다시 보내 주세요.',
  network: '서버에 연결하지 못했습니다. 인터넷 연결을 확인한 뒤 다시 보내 주세요.',
  invalid: '입력 내용을 확인해 주세요. 이메일 형식이 올바른지, 필수 항목이 비어 있지 않은지 살펴 주세요.',
  unconfigured: '현재 홈페이지 문의 접수가 준비되지 않았습니다.',
  server: '메일 발송 중 오류가 발생했습니다. 잠시 후 다시 보내 주세요.',
}

// 예시 값(example.com)은 대체 연락처로 안내하지 않습니다.
const fallbackEmail = company.email.endsWith('@example.com') ? '' : company.email

async function send(data) {
  if (!navigator.onLine) return 'offline'
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    if (res.status === 503) return 'unconfigured'
    if (res.status === 400) return 'invalid'
    const result = await res.json().catch(() => null)
    // 서버가 명시적으로 성공이라고 답한 경우에만 성공 처리
    return res.ok && result?.ok === true ? null : 'server'
  } catch (error) {
    return error.name === 'TimeoutError' ? 'timeout' : 'network'
  }
}

function Fallback() {
  if (!fallbackEmail) return null
  return (
    <p className="fail__fallback">
      계속 실패하면 직접 연락해 주세요.
      <a href={`mailto:${fallbackEmail}`}>{fallbackEmail}</a>
    </p>
  )
}

export default function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | sending | success | failed
  const [reason, setReason] = useState(null)
  const formRef = useRef(null)
  const dialogRef = useRef(null)

  // 실패하면 모달을 띄워 반드시 확인하게 합니다.
  useEffect(() => {
    const dialog = dialogRef.current
    if (status === 'failed' && !dialog.open) dialog.showModal()
    if (status !== 'failed' && dialog.open) dialog.close()
  }, [status])

  async function handleSubmit(event) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setStatus('sending')
    const failure = await send(data)
    setReason(failure)
    if (failure) {
      setStatus('failed')
      return
    }
    form.reset()
    setStatus('success')
  }

  function retry() {
    dialogRef.current.close()
    formRef.current.requestSubmit()
  }

  return (
    <div className="reveal">
      <form className="form" ref={formRef} onSubmit={handleSubmit}>
        <label className="field">
          <span>이름 *</span>
          <input name="name" required maxLength={50} autoComplete="name" />
        </label>
        <label className="field">
          <span>회사 / 소속</span>
          <input name="company" maxLength={80} autoComplete="organization" />
        </label>
        <label className="field">
          <span>이메일 *</span>
          <input name="email" type="email" required maxLength={120} autoComplete="email" />
        </label>
        <label className="field">
          <span>연락처</span>
          <input name="phone" type="tel" maxLength={30} autoComplete="tel" />
        </label>
        <label className="field field--full">
          <span>문의 내용 *</span>
          <textarea name="message" required rows={6} maxLength={3000} />
        </label>

        {/* 스팸 봇 차단용 숨김 항목 */}
        <input type="checkbox" name="botcheck" className="form__trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />

        <label className="consent field--full">
          <input type="checkbox" required />
          <span>
            개인정보 수집·이용에 동의합니다. (필수) 수집 항목: 이름, 회사, 이메일, 연락처, 문의 내용. 목적: 문의 응대.
            보유 기간: 처리 완료 후 1년. 전송에는 외부 메일 발송 서비스(Resend)를 이용합니다. 동의하지 않으면 문의를 보낼 수 없습니다.
          </span>
        </label>

        {reason && (
          <div className="fail field--full" role="alert">
            <strong>문의가 전송되지 않았습니다</strong>
            <p>{FAILURES[reason]}</p>
            <p>작성하신 내용은 그대로 남아 있습니다.</p>
            <Fallback />
          </div>
        )}

        <div className="form__foot field--full">
          <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
            {status === 'sending' ? '보내는 중' : reason ? '다시 보내기' : '문의 보내기'}
          </button>
          <p className="form__status" role="status">
            {status === 'success' && '문의가 접수되었습니다. 확인 후 회신드리겠습니다.'}
          </p>
        </div>
      </form>

      <dialog className="fail-dialog" ref={dialogRef} aria-labelledby="fail-title">
        <h3 id="fail-title">문의가 전송되지 않았습니다</h3>
        <p>{FAILURES[reason]}</p>
        <p>작성하신 내용은 지워지지 않았습니다.</p>
        <Fallback />
        <div className="fail-dialog__actions">
          <button type="button" className="btn btn--primary" onClick={retry}>다시 보내기</button>
          <button type="button" className="btn btn--ghost" onClick={() => dialogRef.current.close()}>닫기</button>
        </div>
      </dialog>
    </div>
  )
}
