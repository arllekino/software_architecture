<template>
  <svg class="brand-architecture-diagram" viewBox="0 0 884 310" role="img" aria-label="Вариант Citadel для локального runtime с модульным ядром и специализированными задачами">
    <defs>
      <marker id="citadel-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="arrow-fill" d="M0 0 L10 5 L0 10 Z" /></marker>
    </defs>
    <rect class="boundary" x="8" y="10" width="868" height="284" rx="8" />
    <text class="group-title" x="26" y="39">Возможная компоновка runtime на площадке клиента</text>
    <rect class="node" x="28" y="102" width="185" height="118" rx="5" />
    <text class="module-name" x="120" y="132">Outpost телеметрии</text>
    <text class="detail" x="120" y="163">Приём и буфер</text>
    <text class="detail" x="120" y="188">Обработка потока</text>
    <rect class="emphasis" x="300" y="75" width="295" height="185" rx="5" />
    <text class="name" x="447" y="108">Модульное приложение</text>
    <text class="module-name" x="447" y="142">API и рабочие экраны</text>
    <text class="module-name" x="447" y="170">Доступ и конфигурация</text>
    <text class="module-name" x="447" y="198">Команды и продуктовая логика</text>
    <text class="detail" x="447" y="235">Большая часть возможностей</text>
    <rect class="node" x="682" y="102" width="170" height="118" rx="5" />
    <text class="module-name" x="767" y="133">Outpost расчётов</text>
    <text class="detail" x="767" y="164">Прогнозы по истории</text>
    <text class="detail" x="767" y="189">Отдельные ресурсы</text>
    <path class="connection" d="M213 150 H300" marker-end="url(#citadel-arrow)" />
    <text class="detail" x="256" y="139">события</text>
    <path class="connection" d="M595 150 H682" marker-end="url(#citadel-arrow)" />
    <text class="detail" x="639" y="138">задания</text>
    <path class="connection" d="M682 200 H595" marker-end="url(#citadel-arrow)" />
    <text class="detail" x="639" y="222">прогноз</text>
  </svg>
</template>
