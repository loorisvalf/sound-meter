const OPTIONS = {
  "animation": false,
  "responsive": true,
  "maintainAspectRatio": false,
  "plugins": {
    "title": {
      "display": false
    },
    "legend": {
      "position": "top",
      "labels": {
        "font": {
          "size": 12
        },
        "boxWidth": 22,
        "color": "#262626",
        "filter": function (item, chart) {
          return item.text.includes("Level");
        }
      }
    }
  },
  "layout": {
    "padding": {
      "top": 0,
      "left": 10,
      "right": 10,
      "bottom": 0
    }
  },
  "scales": {
    "x": {
      "barPercentage": 1.0,
      "categoryPercentage": 1.0,
      "grid": {
        "display": false,
        "drawOnChartArea": true,
        "color": "rgb(0 0 0 / 10%)"
      },
      "ticks": {
        "font": {
          "size": 13
        },
        "color": "#262626"
      },
      "title": {
        "display": true,
        "text": "Time Frame",
        "font": {
          "size": 13
        },
        "color": "#262626"
      }
    },
    "y-axis-v-1": {
      "type": "linear",
      "stacked": true,
      "position": "left",
      "min": 0,
      "max": 120,
      "grid": {
        "display": false,
        "drawOnChartArea": true,
        "color": "rgb(0 0 0 / 10%)"
      },
      "afterFit": function (scale) {
        scale.width = 58;
      },
      "title": {
        "display": true,
        "text": "Sound Level (dB)",
        "font": {
          "size": 13
        },
        "color": "#262626"
      },
      "ticks": {
        "font": {
          "size": 13
        },
        "color": "#262626"
      }
    },
    "y-axis-v-2": {
      "type": "linear",
      "stacked": true,
      "position": "right",
      "min": 0,
      "max": 120,
      "grid": {
        "display": false,
        "color": "rgb(0 0 0 / 10%)"
      },
      "afterFit": function (scale) {
        scale.width = 58;
      },
      "title": {
        "display": true,
        "text": "Noise Level (dB)",
        "font": {
          "size": 13
        },
        "color": "#262626"
      },
      "ticks": {
        "font": {
          "size": 13
        },
        "color": "#262626"
      }
    },
    "y-axis-h-1": {
      "type": "linear",
      "stacked": true,
      "display": false,
      "position": "left",
      "min": 0,
      "max": 120,
      "grid": {
        "display": false
      },
      "ticks": {
        "font": {
          "size": 11
        },
        "color": "#262626"
      }
    },
    "y-axis-h-2": {
      "type": "linear",
      "stacked": true,
      "display": false,
      "position": "left",
      "min": 0,
      "max": 120,
      "grid": {
        "display": false
      },
      "ticks": {
        "font": {
          "size": 11
        },
        "color": "#262626"
      }
    },
    "y-axis-h-3": {
      "type": "linear",
      "stacked": true,
      "display": false,
      "position": "left",
      "min": 0,
      "max": 120,
      "grid": {
        "display": false
      },
      "ticks": {
        "font": {
          "size": 11
        },
        "color": "#262626"
      }
    },
    "y-axis-h-4": {
      "type": "linear",
      "stacked": true,
      "display": false,
      "position": "left",
      "min": 0,
      "max": 120,
      "grid": {
        "display": false
      },
      "ticks": {
        "font": {
          "size": 11
        },
        "color": "#262626"
      }
    },
    "y-axis-h-5": {
      "type": "linear",
      "stacked": true,
      "display": false,
      "position": "left",
      "min": 0,
      "max": 120,
      "grid": {
        "display": false
      },
      "ticks": {
        "font": {
          "size": 11
        },
        "color": "#262626"
      }
    },
    "y-axis-h-6": {
      "type": "linear",
      "stacked": true,
      "display": false,
      "position": "left",
      "min": 0,
      "max": 120,
      "grid": {
        "display": false
      },
      "ticks": {
        "font": {
          "size": 11
        },
        "color": "#262626"
      }
    },
    "y-axis-h-7": {
      "type": "linear",
      "stacked": true,
      "display": false,
      "position": "left",
      "min": 0,
      "max": 120,
      "grid": {
        "display": false
      },
      "ticks": {
        "font": {
          "size": 11
        },
        "color": "#262626"
      }
    },
    "y-axis-h-8": {
      "type": "linear",
      "stacked": true,
      "display": false,
      "position": "left",
      "min": 0,
      "max": 120,
      "grid": {
        "display": false
      },
      "ticks": {
        "font": {
          "size": 11
        },
        "color": "#262626"
      }
    }
  }
};

const PLUGIN = {
  "id": "gridabove",
  "afterDatasetsDraw": function (chart) {
    const area = chart.chartArea;
    const ctx = chart.ctx;
    if (!area) return;
    const drawn = {};
    const lines = [];
    /*  */
    for (const key in chart.scales) {
      const scale = chart.scales[key];
      const grid = scale.options.grid;
      if (!grid || grid.display === false || scale.options.display === false || !scale.ticks.length) continue;
      /*  */
      const tick = scale.ticks[0];
      const color = typeof grid.color === "function" ? grid.color({"chart": chart, "scale": scale, "tick": tick, "index": 0}) : grid.color;
      const width = typeof grid.lineWidth === "function" ? grid.lineWidth({"chart": chart, "scale": scale, "tick": tick, "index": 0}) : grid.lineWidth;
      const horizontal = scale.isHorizontal();
      /*  */
      for (let i = 0; i < scale.ticks.length; i++) {
        const pixel = scale.getPixelForTick(i);
        const inside = horizontal ? (pixel >= area.left && pixel <= area.right) : (pixel >= area.top && pixel <= area.bottom);
        const stamp = (horizontal ? "v" : "h") + Math.round(pixel);
        if (!inside || drawn[stamp]) continue;
        drawn[stamp] = true;
        lines.push({"pixel": pixel, "horizontal": horizontal, "color": color || "rgb(0 0 0 / 10%)", "width": typeof width === "number" ? width : 1});
      }
    }
    /*  */
    ctx.save();
    for (const line of lines) {
      ctx.strokeStyle = line.color;
      ctx.lineWidth = line.width;
      ctx.beginPath();
      if (line.horizontal) {
        ctx.moveTo(line.pixel, area.top);
        ctx.lineTo(line.pixel, area.bottom);
      } else {
        ctx.moveTo(area.left, line.pixel);
        ctx.lineTo(area.right, line.pixel);
      }
      ctx.stroke();
    }
    ctx.restore();
  }
};
