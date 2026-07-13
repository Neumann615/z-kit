import { describe, it, expect } from 'vitest'
import { validateAndExtractIdCard } from './index'

describe('validateAndExtractIdCard', () => {
  it('验证有效的18位身份证号', () => {
    const result = validateAndExtractIdCard('110105199003072039')
    expect(result).not.toBe(false)
    expect(result?.isValid).toBe(true)
    expect(result?.id18).toBe('110105199003072039')
    expect(result?.birthDate).toBe('1990-03-07')
    expect(result?.gender).toBe('M')
  })

  it('验证有效的15位身份证号', () => {
    const result = validateAndExtractIdCard('110105900307203')
    expect(result?.isValid).toBe(true)
    expect(result?.id15).toBe('110105900307203')
    expect(result?.id18).toBe('110105199003072039')
  })

  it('判断性别', () => {
    const maleResult = validateAndExtractIdCard('110105199003072012')
    expect(maleResult?.gender).toBe('M')
    
    const femaleResult = validateAndExtractIdCard('110105199003072020')
    expect(femaleResult?.gender).toBe('F')
  })

  it('计算星座和生肖（中文）', () => {
    const result = validateAndExtractIdCard('110105199003072039')
    expect(result?.zodiac).toBe('双鱼座')
    expect(result?.chineseZodiac).toBe('马')
  })

  it('拒绝无效身份证号', () => {
    expect(validateAndExtractIdCard('')).toBe(false)
    expect(validateAndExtractIdCard('123456')).toBe(false)
    expect(validateAndExtractIdCard('110105199013072039')).toBe(false) // 无效月份
    expect(validateAndExtractIdCard('110105199003322039')).toBe(false) // 无效日期
    expect(validateAndExtractIdCard('110105199003072034')).toBe(false) // 错误校验码
  })

  it('处理边界情况', () => {
    expect(validateAndExtractIdCard(null as any)).toBe(false)
    expect(validateAndExtractIdCard(undefined as any)).toBe(false)
  })
})