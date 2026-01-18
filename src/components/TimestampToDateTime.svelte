<script>
  import { getCurrentTimestamp, timestampToDateTime } from '../utils/dateUtils.js';
  import Card from './Card.svelte';
  import InputGroup from './InputGroup.svelte';
  import ButtonGroup from './ButtonGroup.svelte';
  import ResultDisplay from './ResultDisplay.svelte';
  import InfoBox from './InfoBox.svelte';

  let timestampInput = '';
  let localDateTime = '';
  let utcDateTime = '';
  let showResult = false;

  // Timestamp를 Local DateTime으로 변환
  function convertToDateTime() {
    const ts = parseInt(timestampInput);
    
    if (isNaN(ts) || ts < 0) {
      alert('유효한 타임스탬프를 입력해주세요 (0 이상의 정수).');
      return;
    }

    try {
      const result = timestampToDateTime(ts);
      localDateTime = result.localDateTime;
      utcDateTime = result.utcDateTime;
      showResult = true;
    } catch (error) {
      alert('유효하지 않은 타임스탬프입니다.');
    }
  }

  // 현재 타임스탬프 설정
  function setCurrentTimestamp() {
    timestampInput = getCurrentTimestamp().toString();
    convertToDateTime();
  }

  // Enter 키 처리
  function handleKeyPress(e) {
    if (e.key === 'Enter') {
      convertToDateTime();
    }
  }
</script>

<Card title="🕐 Timestamp → Local DateTime">
  <InputGroup label="타임스탬프 입력 (밀리초)" id="timestamp">
    <input
      type="text"
      id="timestamp"
      placeholder="1737183000000"
      bind:value={timestampInput}
      on:keypress={handleKeyPress}
    />
  </InputGroup>

  <ButtonGroup>
    <button class="btn-primary" on:click={convertToDateTime}>변환하기</button>
    <button class="btn-secondary" on:click={setCurrentTimestamp}>현재 시간</button>
  </ButtonGroup>

  <ResultDisplay 
    show={showResult} 
    label="로컬 시간 (Local)" 
    value={localDateTime}
    small={true}
  >
    <div class="result-label mt-2">UTC 시간</div>
    <div class="result-value small">{utcDateTime}</div>
  </ResultDisplay>

  <InfoBox>
    <strong>Unix Timestamp:</strong><br />
    1970년 1월 1일 이후의 밀리초
  </InfoBox>
</Card>

<style>
  :global(.result-value.small) {
    font-size: 18px;
  }

  @media (max-width: 500px) {
    :global(.result-value.small) {
      font-size: 16px;
    }
  }
</style>
