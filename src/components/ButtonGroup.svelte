<div class="button-group">
  <slot />
</div>

<style>
  .button-group {
    display: flex;
    gap: 10px;
    margin-bottom: 25px;
  }

  :global(.button-group button) {
    flex: 1;
    padding: 14px 24px;
    border: none;
    border-radius: 10px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s;
    font-family: inherit;
  }

  :global(.button-group .btn-primary) {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
  }

  :global(.button-group .btn-primary:hover) {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
  }

  :global(.button-group .btn-secondary) {
    background: #f5f5f5;
    color: #555;
  }

  :global(.button-group .btn-secondary:hover) {
    background: #e0e0e0;
  }

  @media (max-width: 500px) {
    .button-group {
      flex-direction: column;
    }

    :global(.button-group button) {
      width: 100%;
    }
  }
</style>
