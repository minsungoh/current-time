<script>
  export let show = false;
  export let label = '';
  export let value = '';
  export let small = false;
</script>

{#if show}
  <div class="result show">
    <div class="result-label">{label}</div>
    <div class="result-value" class:small>{value}</div>
    <slot />
  </div>
{/if}

<style>
  .result {
    background: #f8f9fa;
    border-radius: 10px;
    padding: 20px;
    margin-top: 25px;
  }

  .result.show {
    animation: fadeIn 0.3s;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .result-label {
    color: #666;
    font-size: 14px;
    margin-bottom: 8px;
    font-weight: 600;
  }

  .result-value {
    color: #333;
    font-size: 24px;
    font-weight: 700;
    word-break: break-all;
    font-family: 'Courier New', monospace;
  }

  .result-value.small {
    font-size: 18px;
  }

  :global(.result .mt-2) {
    margin-top: 16px;
  }

  @media (max-width: 500px) {
    .result-value {
      font-size: 20px;
    }

    .result-value.small {
      font-size: 16px;
    }
  }
</style>
