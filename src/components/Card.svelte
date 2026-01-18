<script>
  export let title = '';
</script>

<div class="container">
  {#if title}
    <h2 class="section-title">{title}</h2>
  {/if}
  <slot />
</div>

<style>
  .container {
    background: white;
    border-radius: 20px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    border: 1px solid #e0e0e0;
    padding: 35px;
  }

  .section-title {
    color: #333;
    text-align: center;
    margin-bottom: 20px;
    font-size: 22px;
    font-weight: 600;
  }

  @media (max-width: 500px) {
    .container {
      padding: 25px 20px;
    }

    .section-title {
      font-size: 20px;
    }
  }
</style>
