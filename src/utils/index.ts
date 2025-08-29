
export const omit = <T extends object, K extends keyof T>(
  obj: T,
  keys: K[]
): Omit<T, K> => {
  const result = { ...obj };
  keys.forEach((key) => {
    delete result[key];
  });
  return result;
};


export const isSameDay = (date1: Date | null, date2: Date | null): boolean => {
  if (!date1 || !date2) return false;
  return date1.toDateString() === date2.toDateString();
};

export const getDaysInMonth = (year: number, month: number): number => {
  return new Date(year, month + 1, 0).getDate();
};

export const getFirstDayOfMonth = (year: number, month: number): number => {
  return new Date(year, month, 1).getDay();
};


export const getDeviceName = () => {
  const ua = navigator.userAgent
  if (ua.includes('Mobile')) return 'Dispositivo Móvel'
  if (ua.includes('Tablet')) return 'Tablet'
  return 'Desktop'
}

export const getBrowserInfo = () => {
  const ua = navigator.userAgent
  if (ua.includes('Chrome')) return 'Chrome'
  if (ua.includes('Firefox')) return 'Firefox'
  if (ua.includes('Safari')) return 'Safari'
  if (ua.includes('Edge')) return 'Edge'
  return 'Desconhecido'
}

export const getOSInfo = () => {
  const platform = navigator.platform
  const ua = navigator.userAgent
  if (ua.includes('Win')) return 'Windows'
  if (ua.includes('Mac')) return 'macOS'
  if (ua.includes('Linux')) return 'Linux'
  if (ua.includes('Android')) return 'Android'
  if (ua.includes('iOS')) return 'iOS'

  return platform
}



export const getVariantStyles = (variant: string) => {
  switch (variant) {
    case 'danger':
      return {
        icon: 'text-red-500',
        confirmBtn: 'bg-red-600 hover:bg-red-700 focus:ring-red-500',
        border: 'border-red-200'
      };
    case 'warning':
      return {
        icon: 'text-yellow-500',
        confirmBtn: 'bg-yellow-600 hover:bg-yellow-700 focus:ring-yellow-500',
        border: 'border-yellow-200'
      };
    case 'info':
      return {
        icon: 'text-blue-500',
        confirmBtn: 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500',
        border: 'border-blue-200'
      };
    default:
      return {
        icon: 'text-red-500',
        confirmBtn: 'bg-red-600 hover:bg-red-700 focus:ring-red-500',
        border: 'border-red-200'
      };
  }
};


export const getIp = () => {
  return fetch('https://api.ipify.org?format=json')
    .then(response => response.json())
    .then(data => data.ip)
    .catch(() => null);
}