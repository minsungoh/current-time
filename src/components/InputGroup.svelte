<script>
  export let label = '';
  export let id = '';
</script>

<div class="input-group">
  {#if label}
    <label for={id}>{label}</label>
  {/if}
  <slot />
</div>

<style>
  .input-group {
    margin-bottom: 20px;
  }

  label {
    display: block;
    color: #555;
    font-weight: 600;
    margin-bottom: 8px;
    font-size: 14px;
  }

  :global(.input-group input[type='text']),
  :global(.input-group input[type='datetime-local']) {
    width: 100%;
    padding: 12px 16px;
    border: 2px solid #e0e0e0;
    border-radius: 10px;
    font-size: 16px;
    transition: border-color 0.3s;
  }

  :global(.input-group input[type='text']) {
    font-family: 'Courier New', monospace;
  }

  :global(.input-group input[type='datetime-local']) {
    font-family: inherit;
  }

  :global(.input-group input[type='text']:focus),
  :global(.input-group input[type='datetime-local']:focus) {
    outline: none;
    border-color: #667eea;
  }

  :global(.input-group input[type='text']::placeholder) {
    color: #aaa;
    font-family: 'Courier New', monospace;
  }
</style>
