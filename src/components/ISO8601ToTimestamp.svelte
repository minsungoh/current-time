<script>
  import { onMount } from 'svelte';
  import { normalizeDateTime, getCurrentISOString, isoToTimestamp } from '../utils/dateUtils.js';
  import Card from './Card.svelte';
  import InputGroup from './InputGroup.svelte';
  import ButtonGroup from './ButtonGroup.svelte';
  import ResultDisplay from './ResultDisplay.svelte';
  import InfoBox from './InfoBox.svelte';

  let datetimeValue = '';
  let timestamp = null;
  let showResult = false;
  let inputMode = 'text'; // 'text' or 'picker'
  let pickerValue = ''; // datetime-local 입력값

  // Date 객체를 datetime-local 형식으로 변환
  function dateToLocalDatetimeString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
  }

  // datetime-local 값을 ISO 8601로 변환
  function pickerValueToISO(value) {
    if (!value) return '';
    const date = new Date(value);
    if (isNaN(date.getTime())) return '';
    return date.toISOString();
  }

  // 피커 값이 변경될 때
  function onPickerChange() {
    const isoString = pickerValueToISO(pickerValue);
    if (isoString) {
      datetimeValue = isoString;
    }
  }

  // 현재 시간 설정
  function setCurrentTime() {
    datetimeValue = getCurrentISOString();
    if (inputMode === 'picker') {
      const date = new Date();
      pickerValue = dateToLocalDatetimeString(date);
    }
    convertToTimestamp();
  }

  // ISO 8601 형식을 Timestamp로 변환
  function convertToTimestamp() {
    if (!datetimeValue) {
      alert('날짜/시간을 입력해주세요.');
      return;
    }

    try {
      // 입력값 정규화
      const normalizedValue = normalizeDateTime(datetimeValue);
      timestamp = isoToTimestamp(normalizedValue);
      
      // 정규화된 값으로 입력 필드 업데이트
      datetimeValue = normalizedValue;
      showResult = true;
    } catch (error) {
      alert('유효하지 않은 날짜/시간 형식입니다.');
    }
  }

  // Enter 키 처리
  function handleKeyPress(e) {
    if (e.key === 'Enter') {
      convertToTimestamp();
    }
  }

  // 페이지 로드 시 현재 시간 설정
  onMount(() => {
    const now = new Date();
    datetimeValue = now.toISOString();
    pickerValue = dateToLocalDatetimeString(now);
    convertToTimestamp();
  });
</script>

<Card title="📅 ISO 8601 → Timestamp">
  <div class="mode-toggle">
    <button 
      class="mode-btn" 
      class:active={inputMode === 'text'}
      on:click={() => { inputMode = 'text'; }}
    >
      ✍️ 텍스트 입력
    </button>
    <button 
      class="mode-btn" 
      class:active={inputMode === 'picker'}
      on:click={() => { inputMode = 'picker'; }}
    >
      📅 날짜 피커
    </button>
  </div>

  {#if inputMode === 'text'}
    <InputGroup label="날짜/시간 입력 (ISO 8601)" id="datetime">
      <input
        type="text"
        id="datetime"
        placeholder="2026-01-18T10:30:00.000Z"
        bind:value={datetimeValue}
        on:keypress={handleKeyPress}
      />
    </InputGroup>
  {:else}
    <InputGroup label="날짜/시간 선택" id="datetime-picker">
      <input
        type="datetime-local"
        id="datetime-picker"
        step="1"
        bind:value={pickerValue}
        on:change={onPickerChange}
      />
      {#if datetimeValue}
        <div class="iso-preview">
          <span class="preview-label">ISO 8601:</span>
          <span class="preview-value">{datetimeValue}</span>
        </div>
      {/if}
    </InputGroup>
  {/if}

  <ButtonGroup>
    <button class="btn-primary" on:click={convertToTimestamp}>변환하기</button>
    <button class="btn-secondary" on:click={setCurrentTime}>현재 시간</button>
  </ButtonGroup>

  <ResultDisplay 
    show={showResult} 
    label="Unix Timestamp (밀리초)" 
    value={timestamp}
  />

  <InfoBox>
    {#if inputMode === 'text'}
      <strong>부분 입력 지원:</strong><br />
      2026-01-18 → 2026-01-18T00:00:00.000Z
    {:else}
      <strong>날짜 피커 모드:</strong><br />
      달력에서 날짜와 시간을 선택하면 자동으로 ISO 8601 형식으로 변환됩니다
    {/if}
  </InfoBox>
</Card>

<style>
  .mode-toggle {
    display: flex;
    gap: 8px;
    margin-bottom: 20px;
    background: #f5f5f5;
    padding: 4px;
    border-radius: 10px;
  }

  .mode-btn {
    flex: 1;
    padding: 10px 16px;
    border: none;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    background: transparent;
    color: #666;
  }

  .mode-btn:hover {
    background: #e0e0e0;
  }

  .mode-btn.active {
    background: white;
    color: #667eea;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  .iso-preview {
    margin-top: 12px;
    padding: 10px 12px;
    background: #f8f9fa;
    border-radius: 6px;
    font-size: 13px;
  }

  .preview-label {
    color: #666;
    font-weight: 600;
    margin-right: 8px;
  }

  .preview-value {
    color: #333;
    font-family: 'Courier New', monospace;
    word-break: break-all;
  }
</style>
