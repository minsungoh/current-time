<div class="info">
  <slot />
</div>

<style>
  .info {
    background: #e3f2fd;
    border-left: 4px solid #2196f3;
    padding: 12px 16px;
    border-radius: 5px;
    margin-top: 20px;
    font-size: 13px;
    color: #555;
  }

  :global(.info strong) {
    color: #1976d2;
  }
</style>
