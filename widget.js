/* global AMOCRM, $ */
define(['jquery'], function($){
  const WIDGET_CODE = 'schedule_widget';

  function unix(date) { return Math.floor(new Date(date).getTime() / 1000); }
  function fmt(d) { return new Date(d).toISOString().slice(0,10); }

  return function(){
    this.getTemplate = function(){ return $('<div id="schedule-root" class="schedule-root"></div>'); };

    this.render = async function(){
      const $root = this.getTemplate();
      this.$el.html($root);
      const cfg = {
        PIPELINE_IDS: ['10050370'],
        FIELD_ID_PROCESS: '902205',
        FIELD_ID_REPEAT: '902711',
        FIELD_ID_CITY: '870377',
        DEFAULT_RANGE: 'month',
        NORM_PER_USER: 7
      };

      const today = new Date();
      const start = fmt(today);

      $root.append(`<div class="sw-header">
        <div class="sw-title">Расписание обработок</div>
        <div class="sw-range">
          <button data-range="week">Неделя</button>
          <button data-range="month">Месяц</button>
        </div>
      </div>`);
      $root.append('<div class="sw-legend">\n <span class="legend legend-ok">≤ '+cfg.NORM_PER_USER+'</span>\n <span class="legend legend-warn">= '+cfg.NORM_PER_USER+'</span>\n <span class="legend legend-over">> '+cfg.NORM_PER_USER+'</span>\n</div>');
      $root.append('<div class="sw-body"><div class="sw-table"></div></div>');
    };

    this.init = function(){ return true; };
    this.bind_actions = function(){ return true; };
    this.settings = function(){ return true; };
    this.onSave = function(){ return true; };
    this.destroy = function(){ return true; };
  };
});
