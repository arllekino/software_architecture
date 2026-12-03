<template>
  <svg class="brand-architecture-diagram" viewBox="0 0 884 320" role="img" aria-label="Измерения и алерты проходят через витрину и API к диспетчеру">
    <defs>
      <marker id="telemetry-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="arrow-fill" d="M0 0 L10 5 L0 10 Z" /></marker>
    </defs>
    <rect class="node" x="10" y="95" width="125" height="70" rx="5" />
    <text class="name" x="72" y="135">Сбор данных</text>
    <rect class="node" x="185" y="95" width="125" height="70" rx="5" />
    <text class="name" x="247" y="125">Очередь</text><text class="module-name" x="247" y="148">событий</text>
    <rect class="emphasis" x="360" y="95" width="125" height="70" rx="5" />
    <text class="module-name" x="422" y="135">Мониторинг</text>
    <rect class="emphasis" x="535" y="95" width="125" height="70" rx="5" />
    <text class="module-name" x="597" y="123">Данные для</text>
    <text class="module-name" x="597" y="146">дашборда</text>
    <rect class="node" x="710" y="95" width="155" height="70" rx="5" />
    <text class="module-name" x="787" y="135">Сервер программы</text>
    <path class="connection" d="M135 130 H185" marker-end="url(#telemetry-arrow)" />
    <path class="connection" d="M310 130 H360" marker-end="url(#telemetry-arrow)" />
    <path class="connection" d="M485 130 H535" marker-end="url(#telemetry-arrow)" />
    <path class="connection" d="M660 130 H710" marker-end="url(#telemetry-arrow)" />
    <path class="connection" d="M247 95 V40 H597 V95" marker-end="url(#telemetry-arrow)" />
    <text class="detail" x="422" y="28">измерения</text>
    <text class="detail" x="510" y="180">предупреждения</text>
    <rect class="node" x="170" y="230" width="155" height="65" rx="5" />
    <text class="module-name" x="247" y="255">История</text><text class="module-name" x="247" y="278">измерений</text>
    <path class="connection" d="M247 165 V230" marker-end="url(#telemetry-arrow)" />
    <rect class="node" x="710" y="230" width="155" height="65" rx="5" />
    <text class="module-name" x="787" y="255">Экран</text><text class="module-name" x="787" y="278">диспетчера</text>
    <path class="connection" d="M787 165 V230" marker-end="url(#telemetry-arrow)" />
    <text class="detail" x="597" y="268">измерения и предупреждения</text>
  </svg>
</template>
