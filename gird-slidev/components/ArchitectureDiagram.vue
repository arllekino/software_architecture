<template>
  <svg class="brand-architecture-diagram" viewBox="0 0 884 320" role="img" aria-label="Граница площадки клиента и сервисов вендора">
    <defs>
      <marker id="architecture-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="arrow-fill" d="M0 0 L10 5 L0 10 Z" /></marker>
    </defs>
    <rect class="boundary" x="10" y="12" width="535" height="295" rx="8" />
    <rect class="boundary" x="670" y="12" width="204" height="295" rx="8" />
    <text class="group-title" x="28" y="40">Площадка клиента</text>
    <text class="group-title" x="688" y="40">Вендор</text>
    <rect class="node" x="30" y="75" width="145" height="80" rx="5" />
    <text class="module-name" x="102" y="105">Оборудование</text>
    <text class="detail" x="102" y="132">Датчики и счётчики</text>
    <rect class="emphasis" x="225" y="75" width="295" height="80" rx="5" />
    <text class="name" x="372" y="105">Программа у клиента</text>
    <text class="detail" x="372" y="132">Наблюдение, предупреждения и команды</text>
    <path class="connection" d="M175 115 H225" marker-end="url(#architecture-arrow)" />
    <rect class="node" x="30" y="205" width="210" height="72" rx="5" />
    <text class="module-name" x="135" y="232">Всё для работы на месте</text>
    <text class="detail" x="135" y="255">Вход, правила, данные</text>
    <path class="connection" d="M240 241 H275 V155" marker-end="url(#architecture-arrow)" />
    <rect class="node" x="315" y="205" width="205" height="72" rx="5" />
    <text class="module-name" x="417" y="234">Установка обновлений</text>
    <text class="detail" x="417" y="256">Проверка и установка</text>
    <rect class="node" x="690" y="75" width="164" height="80" rx="5" />
    <text class="module-name" x="772" y="103">Обновления</text>
    <text class="detail" x="772" y="129">Подпись, лицензии</text>
    <rect class="node" x="690" y="205" width="164" height="72" rx="5" />
    <text class="module-name" x="772" y="234">Установки клиентов</text>
    <text class="detail" x="772" y="256">Статусы, метрики</text>
    <path class="connection" d="M520 222 H610 V115 H690" stroke-dasharray="5 4" marker-end="url(#architecture-arrow)" />
    <path class="connection" d="M520 257 H690" marker-end="url(#architecture-arrow)" />
    <text class="detail" x="593" y="91">запрос обновления</text>
    <text class="detail" x="595" y="283">защищённый канал</text>
  </svg>
</template>
