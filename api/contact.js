// Vercel 서버리스 함수: 문의 폼 내용을 Resend로 메일 발송합니다.
// Vercel 환경변수 (비밀 값이므로 .env에 커밋하지 마세요)
//   RESEND_API_KEY  Resend API 키 (필수)
//   CONTACT_TO      문의를 받을 이메일 (필수, 도메인 인증 전에는 Resend 가입 이메일이어야 함)
//   CONTACT_FROM    보내는 주소 (선택, 도메인 인증 후 변경)

const LIMITS = { name: 50, company: 80, email: 120, phone: 30, message: 3000 }
const REQUIRED = ['name', 'email', 'message']

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'method_not_allowed' })
  }

  let body
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body
  } catch {
    return res.status(400).json({ error: 'invalid_json' })
  }
  if (!body || typeof body !== 'object') return res.status(400).json({ error: 'invalid_body' })

  // 숨김 항목이 채워져 있으면 봇으로 보고 조용히 성공 처리
  if (body.botcheck) return res.status(200).json({ ok: true })

  const data = {}
  for (const [key, max] of Object.entries(LIMITS)) {
    const value = typeof body[key] === 'string' ? body[key].trim() : ''
    if (value.length > max) return res.status(400).json({ error: 'too_long', field: key })
    // 한 줄 항목의 줄바꿈 제거
    data[key] = key === 'message' ? value : value.replace(/[\r\n]+/g, ' ')
  }
  const missing = REQUIRED.find((key) => !data[key])
  if (missing) return res.status(400).json({ error: 'required', field: missing })
  if (!/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(data.email)) {
    return res.status(400).json({ error: 'invalid_email' })
  }

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env
  if (!RESEND_API_KEY || !CONTACT_TO) return res.status(503).json({ error: 'unconfigured' })

  const text = [
    `이름: ${data.name}`,
    `회사/소속: ${data.company || '-'}`,
    `이메일: ${data.email}`,
    `연락처: ${data.phone || '-'}`,
    '',
    '[문의 내용]',
    data.message,
  ].join('\n')

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CONTACT_FROM || '스튜디오선인장 홈페이지 <onboarding@resend.dev>',
        to: [CONTACT_TO],
        reply_to: data.email,
        subject: `[홈페이지 문의] ${data.name}`,
        text,
      }),
      // 클라이언트 제한시간(15초)보다 먼저 실패 응답을 돌려줍니다.
      signal: AbortSignal.timeout(10000),
    })
    if (!response.ok) {
      console.error('Resend error', response.status, await response.text())
      return res.status(502).json({ error: 'send_failed' })
    }
  } catch (error) {
    console.error('Resend request failed', error)
    return res.status(502).json({ error: 'send_failed' })
  }

  return res.status(200).json({ ok: true })
}
