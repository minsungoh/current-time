/**
 * 부분 입력을 완전한 ISO 8601 형식으로 보완
 * @param {string} input - 사용자 입력값
 * @returns {string} - 정규화된 ISO 8601 문자열
 */
export function normalizeDateTime(input) {
  let normalized = input.trim();
  
  // 날짜만 입력된 경우 (예: 2026-01-11)
  if (/^\d{4}-\d{2}-\d{2}$/.test(normalized)) {
    normalized += 'T00:00:00.000Z';
  }
  // 날짜 + 시간(시) (예: 2026-01-11T10)
  else if (/^\d{4}-\d{2}-\d{2}T\d{2}$/.test(normalized)) {
    normalized += ':00:00.000Z';
  }
  // 날짜 + 시간(시:분) (예: 2026-01-11T10:30)
  else if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(normalized)) {
    normalized += ':00.000Z';
  }
  // 날짜 + 시간(시:분:초) (예: 2026-01-11T10:30:45)
  else if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/.test(normalized)) {
    normalized += '.000Z';
  }
  // 날짜 + 시간(밀리초 포함, Z 없음) (예: 2026-01-11T10:30:45.123)
  else if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}$/.test(normalized)) {
    normalized += 'Z';
  }
  
  return normalized;
}

/**
 * 현재 시간을 ISO 8601 형식으로 반환
 * @returns {string} - ISO 8601 형식의 현재 시간
 */
export function getCurrentISOString() {
  return new Date().toISOString();
}

/**
 * 현재 시간을 Unix Timestamp(밀리초)로 반환
 * @returns {number} - Unix Timestamp
 */
export function getCurrentTimestamp() {
  return Date.now();
}

/**
 * Unix Timestamp를 로컬 시간 문자열로 변환
 * @param {number} timestamp - Unix Timestamp(밀리초)
 * @returns {Object} - { localDateTime, utcDateTime }
 */
export function timestampToDateTime(timestamp) {
  const date = new Date(timestamp);
  
  if (isNaN(date.getTime())) {
    throw new Error('Invalid timestamp');
  }

  // UTC 시간
  const utcDateTime = date.toISOString();
  
  // 로컬 시간
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  const ms = String(date.getMilliseconds()).padStart(3, '0');
  
  // 타임존 오프셋
  const offset = -date.getTimezoneOffset();
  const offsetHours = String(Math.floor(Math.abs(offset) / 60)).padStart(2, '0');
  const offsetMinutes = String(Math.abs(offset) % 60).padStart(2, '0');
  const offsetSign = offset >= 0 ? '+' : '-';
  
  const localDateTime = `${year}-${month}-${day}T${hours}:${minutes}:${seconds}.${ms}${offsetSign}${offsetHours}:${offsetMinutes}`;
  
  return { localDateTime, utcDateTime };
}

/**
 * ISO 8601 문자열을 Unix Timestamp(밀리초)로 변환
 * @param {string} isoString - ISO 8601 형식의 날짜/시간 문자열
 * @returns {number} - Unix Timestamp
 */
export function isoToTimestamp(isoString) {
  const date = new Date(isoString);
  
  if (isNaN(date.getTime())) {
    throw new Error('Invalid ISO 8601 string');
  }
  
  return date.getTime();
}
