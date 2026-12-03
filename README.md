# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## 문의 폼 메일 발송 설정 (Resend)

`api/contact.js`(Vercel 서버리스 함수)가 문의 내용을 메일로 보냅니다.

1. https://resend.com 에 **문의를 받을 이메일**로 가입하고 API 키를 발급합니다.
2. Vercel > Settings > Environment Variables에 추가합니다.
   - `RESEND_API_KEY`: API 키 (비밀 값, 저장소에 커밋 금지)
   - `CONTACT_TO`: 문의를 받을 이메일
   - `CONTACT_FROM` (선택): 도메인 인증 후 보내는 주소
3. Redeploy 후 폼으로 테스트합니다. 스팸함도 확인하세요.

도메인을 인증하기 전에는 Resend 가입 이메일로만 받을 수 있습니다.
로컬 `npm run dev`에서는 `/api`가 실행되지 않습니다.
