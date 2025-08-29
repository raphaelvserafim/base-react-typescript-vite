import { useState, useEffect } from 'react'
import FingerprintJS from '@fingerprintjs/fingerprintjs'
import { configs } from '../configs'

export const useDeviceFingerprint = () => {
  const [deviceId, setDeviceId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const generateFingerprint = async () => {
      try {
        const savedDeviceId = localStorage.getItem(configs.LOCAL_STORAGE.DEVICE_ID)
        if (savedDeviceId) {
          setDeviceId(savedDeviceId)
          setLoading(false)
          return
        }
        const fp = await FingerprintJS.load()
        const result = await fp.get()
        localStorage.setItem(configs.LOCAL_STORAGE.DEVICE_ID, result.visitorId)
        setDeviceId(result.visitorId)
      } catch (error) {
        console.error('Erro ao gerar fingerprint:', error)
        const fallbackId = generateFallbackDeviceId()
        localStorage.setItem(configs.LOCAL_STORAGE.DEVICE_ID, fallbackId)
        setDeviceId(fallbackId)
      } finally {
        setLoading(false)
      }
    }

    generateFingerprint()
  }, [])

  return { deviceId, loading }
}

const generateFallbackDeviceId = () => {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    return Math.random().toString(36).substring(2, 15)
  }

  ctx.textBaseline = 'top'
  ctx.font = '14px Arial'
  ctx.fillText('Device fingerprint', 2, 2)
  const deviceInfo = {
    screen: `${screen.width}x${screen.height}`,
    colorDepth: screen.colorDepth,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    language: navigator.language,
    platform: navigator.platform,
    cookieEnabled: navigator.cookieEnabled,
    canvas: canvas.toDataURL(),
    userAgent: navigator.userAgent
  }
  const str = JSON.stringify(deviceInfo)
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }

  return Math.abs(hash).toString(36)
}

