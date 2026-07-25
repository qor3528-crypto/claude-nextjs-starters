import { z } from 'zod'

/**
 * 재사용 가능한 이메일 스키마
 * 빈 값과 형식 오류를 구분해서 안내하기 위해 min → email 순으로 검증
 */
export const emailSchema = z
  .string()
  .min(1, '이메일을 입력해 주세요.')
  .pipe(z.email('올바른 이메일 주소를 입력해 주세요.'))

/** 로그인 폼 스키마 */
export const loginSchema = z.object({
  email: emailSchema,
  password: z
    .string()
    .min(1, '비밀번호를 입력해 주세요.')
    .min(8, '비밀번호는 최소 8자 이상이어야 합니다.'),
  rememberMe: z.boolean(),
})

export type LoginFormData = z.infer<typeof loginSchema>
