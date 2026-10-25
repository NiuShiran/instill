// 人物画像报告 · 量化图表
(function() {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var bg2 = style.getPropertyValue('--bg2').trim();

  // --- 雷达图：人格维度八象限 ---
  var radarEl = document.getElementById('chart-radar');
  if (radarEl) {
    var radar = echarts.init(radarEl, null, { renderer: 'svg' });
    var buildOption = function() {
      var narrow = radarEl.clientWidth < 480;
      return {
      animation: false,
      color: [accent],
      tooltip: { appendToBody: true },
      radar: {
        indicator: [
          { name: '自我认知', max: 10 },
          { name: '意志韧性', max: 10 },
          { name: '学习广度', max: 10 },
          { name: '意义系统', max: 10 },
          { name: '情绪调节', max: 10 },
          { name: '社交广度', max: 10 },
          { name: '亲密承诺', max: 10 },
          { name: '方向决断', max: 10 }
        ],
        radius: narrow ? '56%' : '68%',
        center: ['50%', '52%'],
        axisName: {
          color: ink,
          fontSize: narrow ? 12 : 14,
          fontFamily: 'DM Mono, Songti SC, Noto Serif CJK SC, serif'
        },
        splitArea: {
          areaStyle: {
            color: ['rgba(0,0,0,0)', bg2]
          }
        },
        splitLine: { lineStyle: { color: rule } },
        axisLine: { lineStyle: { color: rule } }
      },
      series: [{
        type: 'radar',
        data: [{
          value: [9.5, 9.0, 9.0, 8.5, 7.5, 7.5, 6.0, 6.5],
          name: '人格维度评分',
          symbol: 'circle',
          symbolSize: 6,
          itemStyle: { color: accent },
          lineStyle: { color: accent, width: 2 },
          areaStyle: { color: accent, opacity: 0.16 },
          label: {
            show: true,
            color: accent2,
            fontSize: 11,
            fontFamily: 'DM Mono, monospace',
            formatter: function(p) { return p.value; }
          }
        }]
      }]
      };
    };
    radar.setOption(buildOption());
    window.addEventListener('resize', function() {
      radar.setOption(buildOption());
      radar.resize();
    });
  }
})();
