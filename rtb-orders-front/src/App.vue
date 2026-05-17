<template>
  <div class="app">
    <header class="topbar">
      <div class="brand">
        <span>RTB</span>HOUSE
      </div>

      <nav>
        <RouterLink to="/">Orders</RouterLink>
        <RouterLink to="/info">Info</RouterLink>
      </nav>
    </header>

    <main>
      <RouterView />
    </main>
  </div>
</template>