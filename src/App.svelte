<script>
  import ISO8601ToTimestamp from './components/ISO8601ToTimestamp.svelte';
  import TimestampToDateTime from './components/TimestampToDateTime.svelte';
</script>

<div class="app-wrapper">
  <div class="main-container">
    <h1 class="main-title">Timestamp Converter</h1>
    <p class="main-subtitle">양방향 날짜/시간 변환 도구</p>

    <div class="converter-grid">
      <ISO8601ToTimestamp />
      <TimestampToDateTime />
    </div>
  </div>
</div>

<style>
  :global(body) {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
      Ubuntu, Cantarell, sans-serif;
  }

  .app-wrapper {
    background: white;
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
  }

  .main-container {
    width: 100%;
    max-width: 1100px;
  }

  .main-title {
    color: #333;
    text-align: center;
    margin-bottom: 10px;
    font-size: 36px;
    font-weight: 700;
  }

  .main-subtitle {
    color: #666;
    text-align: center;
    margin-bottom: 40px;
    font-size: 16px;
  }

  .converter-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
    gap: 30px;
  }

  @media (max-width: 1000px) {
    .converter-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 500px) {
    .main-title {
      font-size: 28px;
    }

    .main-subtitle {
      font-size: 14px;
    }

    .converter-grid {
      grid-template-columns: 1fr;
      gap: 20px;
    }
  }
</style>
