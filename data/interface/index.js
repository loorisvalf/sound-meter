const FREEZEPLUGIN = {
  "id": "freezemarker",
  "afterDatasetsDraw": function (chart) {
    if (!config.app.freeze.active) return;
    const area = chart.chartArea;
    const ctx = chart.ctx;
    if (!area || !ctx) return;
    /*  */
    ctx.save();
    ctx.strokeStyle = "rgba(128, 128, 128, 0.9)";
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(area.right - 2, area.top);
    ctx.lineTo(area.right - 2, area.bottom);
    ctx.stroke();
    ctx.restore();
  }
};

var config = {
  "addon": {
    "microphone": "chrome://settings/content/microphone",
    "homepage": function () {
      return chrome.runtime.getManifest().homepage_url;
    }
  },
  "resize": {
    "timeout": null,
    "method": function () {
      if (config.port.name === "win") {
        if (config.resize.timeout) window.clearTimeout(config.resize.timeout);
        config.resize.timeout = window.setTimeout(async function () {
          const current = await chrome.windows.getCurrent();
          /*  */
          config.storage.write("interface.size", {
            "top": current.top,
            "left": current.left,
            "width": current.width,
            "height": current.height
          });
        }, 1000);
      }
    }
  },
  "storage": {
    "local": {},
    "read": function (id) {
      return config.storage.local[id];
    },
    "load": function (callback) {
      chrome.storage.local.get(null, function (e) {
        config.storage.local = e;
        callback();
      });
    },
    "write": function (id, data) {
      if (id) {
        if (data !== '' && data !== null && data !== undefined) {
          let tmp = {};
          tmp[id] = data;
          config.storage.local[id] = data;
          chrome.storage.local.set(tmp, function () {});
        } else {
          delete config.storage.local[id];
          chrome.storage.local.remove(id, function () {});
        }
      }
    }
  },
  "port": {
    "name": '',
    "connect": function () {
      config.port.name = "webapp";
      const context = document.documentElement.getAttribute("context");
      /*  */
      if (chrome.runtime) {
        if (chrome.runtime.connect) {
          if (context !== config.port.name) {
            if (document.location.search === "?tab") config.port.name = "tab";
            if (document.location.search === "?win") config.port.name = "win";
            if (document.location.search === "?popup") config.port.name = "popup";
            /*  */
            if (config.port.name === "popup") {
              document.documentElement.style.width = "780px";
              document.documentElement.style.height = "600px";
              OPTIONS.scales["y-axis-v-1"].title.display = false;
              OPTIONS.scales["y-axis-v-2"].title.display = false;
            }
            /*  */
            chrome.runtime.connect({"name": config.port.name});
          }
        }
      }
      /*  */
      document.documentElement.setAttribute("context", config.port.name);
    }
  },
  "load": function () {
    config.app.elements.theme = document.getElementById("theme");
    config.app.elements.canvas = document.querySelector("canvas");
    config.app.elements.loader = document.querySelector(".loader");
    config.app.elements.reload = document.getElementById("reload");
    config.app.elements.support = document.getElementById("support");
    config.app.elements.interval = document.getElementById("interval");
    config.app.elements.donation = document.getElementById("donation");
    config.app.elements.calibration = document.getElementById("calibration");
    config.app.elements.range = document.getElementById("sensitivity-factor");
    config.app.elements.context = config.app.elements.canvas.getContext("2d");
    config.app.elements.audioworklet = document.getElementById("audioworklet");
    config.app.elements.progress = config.app.elements.loader.querySelector('p');
    config.app.elements.scriptprocessor = document.getElementById("scriptprocessor");
    config.app.elements.db = document.getElementById("db");
    config.app.elements.min = document.getElementById("min");
    config.app.elements.max = document.getElementById("max");
    config.app.elements.level = document.getElementById("level");
    config.app.elements.noise = document.getElementById("noise");
    config.app.elements.pause = document.getElementById("pause");
    config.app.elements.reset = document.getElementById("reset");
    config.app.elements.export = document.getElementById("export");
    config.app.elements.import = document.getElementById("import");
    config.app.elements.history = document.getElementById("history");
    config.app.elements.average = document.getElementById("average");
    config.app.elements.settings = document.getElementById("settings");
    config.app.elements.backbutton = document.getElementById("backbutton");
    config.app.elements.reloadbutton = document.getElementById("reloadbutton");
    config.app.elements.decimals = document.getElementById("decimals");
    config.app.elements.duration = document.getElementById("duration");
    config.app.elements.rawaudio = document.getElementById("rawaudio");
    config.app.elements.normalized = document.getElementById("normalized");
    config.app.elements.importfile = document.getElementById("import-file");
    config.app.elements.startpaused = document.getElementById("start-paused");
    config.app.elements.themedefault = document.getElementById("theme-default");
    config.app.elements.smooth = document.getElementById("smooth");
    config.app.elements.grid = document.getElementById("grid");
    config.app.elements.axistitle = document.getElementById("axis-title");
    config.app.elements.canvassize = document.getElementById("canvas-size");
    config.app.elements.chartcolors = document.getElementById("chart-colors");
    config.app.elements.record = document.getElementById("record");
    config.app.elements.recordformat = document.getElementById("record-format");
    config.app.elements.freeze = document.getElementById("freeze");
    config.app.elements.snapshot = document.getElementById("snapshot");
    config.app.elements.copysnapshot = document.getElementById("copysnapshot");
    config.app.elements.stats = document.getElementById("stats");
    config.app.elements.showstats = document.getElementById("show-stats");
    config.app.elements.showbadge = document.getElementById("show-badge");
    config.app.elements.threshold = document.getElementById("threshold");
    config.app.elements.detail = document.getElementById("show-detail");
    config.app.elements.claps = document.getElementById("claps");
    config.app.elements.wizard = document.getElementById("wizard");
    config.app.elements.monitor = document.getElementById("monitor");
    config.app.elements.monitorcard = document.querySelector(".monitor");
    config.app.elements.monitorcanvas = document.querySelector(".monitor canvas");
    /*  */
    config.app.elements.monitorclose = document.createElement("span");
    config.app.elements.monitorclose.className = "monitor-close";
    config.app.elements.monitorclose.title = "Close monitor";
    config.app.elements.monitorclose.textContent = "×";
    config.app.elements.monitorclose.setAttribute("role", "button");
    config.app.elements.monitorclose.setAttribute("tabindex", "0");
    config.app.elements.monitorclose.setAttribute("aria-label", "Close monitor");
    config.app.elements.monitorcard.appendChild(config.app.elements.monitorclose);
    /*  */
    config.app.elements.reload.addEventListener("click", function () {
      document.location.reload();
    });
    /*  */
    config.app.elements.calibration.addEventListener("change", function (e) {
      const target = parseInt(e.target.value);
      const value = isNaN(target) ? config.app.calibration.value : Math.min(Math.max(target, 0), 120);
      /*  */
      config.app.calibration.value = value;
      config.app.elements.calibration.value = value;
    });
    /*  */
    config.app.elements.audioworklet.addEventListener("change", function (e) {
      config.app.engine.audioworklet = e.target.checked;
      config.app.engine.scriptprocessor = !e.target.checked;
      /*  */
      window.setTimeout(function () {config.app.elements.reload.click()}, 300);
    });
    /*  */
    config.app.elements.scriptprocessor.addEventListener("change", function (e) {
      config.app.engine.audioworklet = !e.target.checked;
      config.app.engine.scriptprocessor = e.target.checked;
      /*  */
      window.setTimeout(function () {config.app.elements.reload.click()}, 300);
    });
    /*  */
    config.app.elements.support.addEventListener("click", function () {
      if (config.port.name !== "webapp") {
        const url = config.addon.homepage();
        chrome.tabs.create({"url": url, "active": true});
      }
    }, false);
    /*  */
    config.app.elements.donation.addEventListener("click", function () {
      if (config.port.name !== "webapp") {
        const url = config.addon.homepage() + "?reason=support";
        chrome.tabs.create({"url": url, "active": true});
      }
    }, false);
    /*  */
    config.app.elements.interval.addEventListener("change", function (e) {
      const target = parseInt(e.target.value);
      const value = isNaN(target) ? config.app.interval.value : Math.min(Math.max(target, 1), 10000);
      config.app.interval.value = value;
      config.app.elements.interval.value = value;
      if (config.app.soundmeter.running) config.app.soundmeter.render();
    });
    /*  */
    config.app.elements.theme.addEventListener("click", function () {
      const resolved = document.documentElement.getAttribute("theme");
      const mode = resolved === "dark" ? "light" : "dark";
      /*  */
      config.app.themedefault.mode = mode;
      config.app.theme.apply(mode);
      config.app.elements.themedefault.value = mode;
    });
    /*  */
    config.app.elements.settings.addEventListener("click", function () {
      if (document.documentElement.getAttribute("view") === "settings") {
        document.documentElement.removeAttribute("view");
        config.app.canvassize.apply();
        config.app.soundmeter.monitor.apply();
        if (window.soundchart) window.soundchart.resize();
      } else {
        document.documentElement.setAttribute("view", "settings");
        const first = document.querySelector(".settings select");
        if (first) first.focus();
      }
    });
    /*  */
    config.app.elements.backbutton.addEventListener("click", function () {config.app.elements.settings.click()});
    /*  */
    config.app.elements.reloadbutton.addEventListener("click", function () {config.app.elements.reload.click()});
    /*  */
    config.app.elements.pause.addEventListener("click", function () {
      if (config.app.soundmeter.running) {
        config.app.soundmeter.pause();
      } else {
        config.app.soundmeter.start();
      }
    });
    /*  */
    config.app.elements.record.addEventListener("click", function () {
      if (config.app.recorder.active) {
        config.app.recorder.stop();
      } else {
        config.app.recorder.start();
      }
    });
    /*  */
    config.app.elements.freeze.addEventListener("click", config.app.freeze.toggle);
    config.app.elements.snapshot.addEventListener("click", config.app.snapshot.save);
    config.app.elements.copysnapshot.addEventListener("click", config.app.snapshot.copy);
    config.app.elements.wizard.addEventListener("click", config.app.wizard.open);
    /*  */
    config.app.elements.showstats.addEventListener("change", function (e) {
      config.app.showstats.enabled = e.target.checked;
      document.documentElement.setAttribute("data-stats", String(e.target.checked));
      config.app.layout.refresh();
      config.app.stats.apply();
    });
    /*  */
    config.app.elements.claps.addEventListener("change", function (e) {
      config.app.claps.enabled = e.target.checked;
    });
    /*  */
    config.app.elements.detail.addEventListener("change", function (e) {
      config.app.detail.enabled = e.target.checked;
      if (!config.app.freeze.active) config.app.soundmeter.readout();
    });
    /*  */
    config.app.elements.showbadge.addEventListener("change", function (e) {
      config.app.showbadge.enabled = e.target.checked;
      config.app.badge.last = 0;
      /*  */
      if (!e.target.checked) config.app.badge.clear();
      else config.app.badge.push(config.app.soundmeter.sound.db);
    });
    /*  */
    config.app.elements.threshold.addEventListener("change", function (e) {
      const target = parseInt(e.target.value);
      const value = isNaN(target) ? config.app.threshold.value : Math.min(Math.max(target, 0), 120);
      /*  */
      config.app.threshold.value = value;
      config.app.elements.threshold.value = value;
    });
    /*  */
    config.app.elements.themedefault.addEventListener("change", function (e) {
      config.app.themedefault.mode = e.target.value;
      config.app.theme.apply(e.target.value);
    });
    /*  */
    config.app.elements.smooth.addEventListener("change", function (e) {
      config.app.smooth.value = e.target.value === "true";
      config.app.chartstyle.apply();
    });
    /*  */
    config.app.elements.grid.addEventListener("change", function (e) {
      config.app.gridmode.value = e.target.value;
      config.app.chartstyle.apply();
    });
    /*  */
    config.app.elements.axistitle.addEventListener("change", function (e) {
      config.app.axistitle.value = e.target.checked;
      config.app.chartstyle.apply();
    });
    /*  */
    config.app.elements.canvassize.addEventListener("change", function (e) {
      config.app.canvassize.mode = e.target.value;
      config.app.canvassize.apply();
    });
    /*  */
    config.app.elements.chartcolors.addEventListener("change", function (e) {
      config.app.chartcolors.mode = e.target.value;
      config.app.chartcolors.apply();
    });
    /*  */
    config.app.elements.recordformat.addEventListener("change", function (e) {
      config.storage.write("record-format", e.target.value);
    });
    /*  */
    config.app.elements.history.addEventListener("change", function (e) {
      const value = parseInt(e.target.value);
      /*  */
      config.app.history.count = value;
      config.app.soundmeter.rebuild();
    });
    /*  */
    config.app.elements.decimals.addEventListener("change", function (e) {
      config.app.decimals.count = parseInt(e.target.value);
    });
    /*  */
    config.app.elements.startpaused.addEventListener("change", function (e) {
      config.app.session.paused = e.target.checked;
    });
    /*  */
    config.app.elements.rawaudio.addEventListener("change", function (e) {
      config.app.rawaudio.enabled = e.target.checked;
    });
    /*  */
    config.app.elements.export.addEventListener("click", config.app.settings.export);
    /*  */
    config.app.elements.import.addEventListener("click", function () {
      config.app.elements.importfile.click();
    });
    /*  */
    config.app.elements.importfile.addEventListener("change", config.app.settings.import);
    /*  */
    config.app.elements.reset.addEventListener("click", config.app.settings.reset);
    /*  */
    window.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      const target = e.target;
      if (!target.getAttribute || target.getAttribute("role") !== "button") return;
      e.preventDefault();
      target.click();
    });
    /*  */
    window.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (config.app.wizard.active) {
        config.app.wizard.close();
        return;
      }
      const panel = document.querySelector(".settings");
      const inside = panel && panel.contains(document.activeElement);
      const open = document.documentElement.getAttribute("view");
      document.documentElement.removeAttribute("view");
      if (open) {
        config.app.canvassize.apply();
        config.app.soundmeter.monitor.apply();
        if (window.soundchart) window.soundchart.resize();
      }
      if (inside) config.app.elements.settings.focus();
    }, true);
    /*  */
    config.app.elements.range.addEventListener("input", function (e) {
      config.app.sensitivity.live = Number(e.target.value);
      e.target.nextElementSibling.value = (100 / config.app.sensitivity.live).toFixed(1) + '%';
    });
    /*  */
    config.app.elements.range.addEventListener("change", function (e) {
      config.app.sensitivity.live = null;
      config.app.sensitivity.factor = Number(e.target.value);
    });
    /*  */
    /*  */
    config.app.elements.monitor.addEventListener("change", function (e) {
      config.app.show.monitor = e.target.checked;
      config.app.elements.monitorcard.style.display = config.app.show.monitor ? "flex": "none";
      config.app.soundmeter.monitor.apply();
      config.app.soundmeter.monitor.draw();
    });
    /*  */
    config.app.elements.monitorcard.addEventListener("pointerdown", config.app.soundmeter.monitor.ongrab, false);
    /*  */
    config.app.elements.monitorclose.addEventListener("pointerdown", function (e) {e.stopPropagation()});
    config.app.elements.monitorclose.addEventListener("click", config.app.soundmeter.monitor.onclose);
    /*  */
    window.addEventListener("resize", function () {
      config.app.canvassize.apply();
      if (window.soundchart) window.soundchart.resize();
      if (config.app.elements.monitorcard.style.display !== "none" && config.app.elements.monitorcard.offsetWidth) config.app.soundmeter.monitor.apply();
    });
    /*  */
    document.documentElement.setAttribute("data-paused", "false");
    document.documentElement.setAttribute("data-recording", "false");
    document.documentElement.setAttribute("data-frozen", "false");
    document.documentElement.setAttribute("data-wizard", "false");
    document.documentElement.setAttribute("data-alert", "false");
    /*  */
    config.app.wizard.build();
    config.app.elements.wizardclose.addEventListener("click", config.app.wizard.close);
    config.app.elements.wizardmeasure.addEventListener("click", config.app.wizard.measure);
    config.app.elements.wizardapply.addEventListener("click", config.app.wizard.apply);
    config.app.elements.wizardcancel.addEventListener("click", config.app.wizard.close);
    /*  */
    config.storage.load(config.app.start);
    window.removeEventListener("load", config.load, false);
  },
  "app": {
    "elements": {},
    "analyser": null,
    "microphone": null,
    "audiocontext": null,
    "variable": {
      "data": DATA, 
      "options": OPTIONS,
      "plugins": [PLUGIN, FREEZEPLUGIN]
    },
    "sensitivity": {
      "live": null,
      set factor (val) {config.storage.write("sensitivity-factor", val)},
      get factor () {return config.app.sensitivity.live !== null ? config.app.sensitivity.live : (config.storage.read("sensitivity-factor") !== undefined ? config.storage.read("sensitivity-factor") : 1)}
    },
    "calibration": {
      set value (val) {config.storage.write("calibration", val)},
      get value () {return config.storage.read("calibration") !== undefined ? config.storage.read("calibration") : 30}
    },
    "interval": {
      "instance": null,
      set value (val) {config.storage.write("interval", val)},
      get value () {return config.storage.read("interval") !== undefined ? config.storage.read("interval") : 250}
    },
    "engine": {
      set audioworklet (val) {config.storage.write("audioworklet", val)},
      set scriptprocessor (val) {config.storage.write("scriptprocessor", val)},
      get audioworklet () {return config.storage.read("audioworklet") !== undefined ? config.storage.read("audioworklet") : true},
      get scriptprocessor () {return config.storage.read("scriptprocessor") !== undefined ? config.storage.read("scriptprocessor") : false},
      "normalize": function () {
        if (config.app.engine.audioworklet && config.app.engine.scriptprocessor) config.storage.write("scriptprocessor", false);
        if (!config.app.engine.audioworklet && !config.app.engine.scriptprocessor) config.storage.write("audioworklet", true);
      }
    },
    "history": {
      set count (val) {config.storage.write("history", val)},
      get count () {return config.storage.read("history") !== undefined ? config.storage.read("history") : 30}
    },
    "decimals": {
      set count (val) {config.storage.write("decimals", val)},
      get count () {return config.storage.read("decimals") !== undefined ? config.storage.read("decimals") : 2}
    },
    "session": {
      set paused (val) {config.storage.write("start-paused", val)},
      get paused () {return config.storage.read("start-paused") !== undefined ? config.storage.read("start-paused") : false}
    },
    "rawaudio": {
      set enabled (val) {config.storage.write("rawaudio", val)},
      get enabled () {return config.storage.read("rawaudio") !== undefined ? config.storage.read("rawaudio") : true}
    },
    "themedefault": {
      set mode (val) {config.storage.write("theme-default", val)},
      get mode () {return config.storage.read("theme-default") !== undefined ? config.storage.read("theme-default") : "system"}
    },
    "smooth": {
      set value (val) {config.storage.write("smooth", val)},
      get value () {return config.storage.read("smooth") !== undefined ? config.storage.read("smooth") : true}
    },
    "grid": {
      set value (val) {config.storage.write("grid", val)},
      get value () {return config.storage.read("grid") !== undefined ? config.storage.read("grid") : false}
    },
    "gridmode": {
      set value (val) {
        config.storage.write("grid-mode", val);
        config.storage.write("grid", val !== "none");
      },
      /*
        legacy fallback: before grid-mode existed the boolean grid key
        decided on/off, so map it here (true means "both")
      */
      get value () {
        const stored = config.storage.read("grid-mode");
        return stored !== undefined ? stored : (config.app.grid.value ? "both" : "none");
      }
    },
    "axistitle": {
      set value (val) {config.storage.write("axis-title", val)},
      get value () {return config.storage.read("axis-title") !== undefined ? config.storage.read("axis-title") : true}
    },
    "show": {
      set monitor (val) {config.storage.write("show-monitor", val)},
      get monitor () {return config.storage.read("show-monitor") !== undefined ? config.storage.read("show-monitor") : false}
    },
    "canvassize": {
      set mode (val) {config.storage.write("canvas-size", val)},
      get mode () {return config.storage.read("canvas-size") !== undefined ? config.storage.read("canvas-size") : "responsive"},
      "apply": function () {
        const mode = config.app.canvassize.mode;
        const canvas = document.querySelector(".content canvas");
        const box = canvas.parentNode;
        /*  */
        if (mode === "fixed-width" || mode === "fixed-both") {
          box.style.width = Math.min(1000, window.innerWidth - 16) + "px";
          box.style.margin = "0 auto";
        } else {
          box.style.width = "";
          box.style.margin = "";
        }
        /*  */
        canvas.style.height = mode === "fixed-height" || mode === "fixed-both" ? "clamp(0px, calc(100vh - 230px - var(--meter-extra, 0px)), 500px)" : "";
      }
    },
    "chartcolors": {
      set mode (val) {config.storage.write("chart-colors", val)},
      get mode () {return config.storage.read("chart-colors") !== undefined ? config.storage.read("chart-colors") : "normal"},
      "apply": function () {
        const mode = config.app.chartcolors.mode;
        const palette = {
          "dimmer": ["#3575a7", "#3d8c5f", "#ad7f2e", "#a54b4b"],
          "normal": ["#4eacf6", "#5ace8c", "#ffbb43", "#f36e6e"],
          "lighter": ["#b8defb", "#bdebd1", "#ffe4b4", "#fac5c5"],
          "faded": ["rgba(78, 172, 246, 0.45)", "rgba(90, 206, 140, 0.45)", "rgba(255, 187, 67, 0.45)", "rgba(243, 110, 110, 0.45)"]
        };
        const list = palette[mode] || palette.normal;
        /*  */
        for (let i = 2; i < DATA.datasets.length; i++) {
          const color = list[Math.floor((i - 2) / 2)];
          DATA.datasets[i].borderColor = color;
          DATA.datasets[i].backgroundColor = color;
        }
        /*  */
        if (window.soundchart) window.soundchart.update();
      }
    },
    "showstats": {
      set enabled (val) {config.storage.write("show-stats", val)},
      get enabled () {return config.storage.read("show-stats") !== undefined ? config.storage.read("show-stats") : false}
    },
    "detail": {
      set enabled (val) {config.storage.write("show-detail", val)},
      get enabled () {return config.storage.read("show-detail") !== undefined ? config.storage.read("show-detail") : true}
    },
    "showbadge": {
      set enabled (val) {config.storage.write("show-badge", val)},
      get enabled () {return config.storage.read("show-badge") !== undefined ? config.storage.read("show-badge") : false}
    },
    "claps": {
      set enabled (val) {config.storage.write("show-claps", val)},
      get enabled () {return config.storage.read("show-claps") !== undefined ? config.storage.read("show-claps") : false}
    },
    "threshold": {
      set value (val) {config.storage.write("threshold", val)},
      get value () {return config.storage.read("threshold") !== undefined ? config.storage.read("threshold") : 0}
    },
    "theme": {
      "apply": function (mode) {
        const resolved = mode === "system" ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : mode;
        /*  */
        DATA.datasets[0].borderColor = resolved === "light" ? "#333333" : "#ebebeb";
        document.documentElement.setAttribute("theme", resolved);
        config.app.update.chart.color(OPTIONS, resolved);
        /*  */
        if (window.soundchart) window.soundchart.update();
      },
      "listen": function () {
        window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () {
          if (config.app.themedefault.mode === "system") config.app.theme.apply("system");
        });
      }
    },
    "settings": {
      "keys": ["theme-default", "history", "decimals", "start-paused", "rawaudio", "audioworklet", "scriptprocessor", "show-monitor", "show-stats", "show-detail", "show-badge", "show-claps", "threshold", "interval", "calibration", "sensitivity-factor", "smooth", "grid", "grid-mode", "axis-title", "canvas-size", "chart-colors", "record-format"],
      "sync": function () {
        config.app.engine.normalize();
        config.app.elements.themedefault.value = config.app.themedefault.mode;
        config.app.elements.history.value = config.app.history.count;
        config.app.elements.decimals.value = config.app.decimals.count;
        config.app.elements.startpaused.checked = config.app.session.paused;
        config.app.elements.rawaudio.checked = config.app.rawaudio.enabled;
        config.app.elements.audioworklet.checked = config.app.engine.audioworklet;
        config.app.elements.scriptprocessor.checked = config.app.engine.scriptprocessor;
        config.app.elements.monitor.checked = config.app.show.monitor;
        config.app.elements.showstats.checked = config.app.showstats.enabled;
        config.app.elements.showbadge.checked = config.app.showbadge.enabled;
        config.app.elements.claps.checked = config.app.claps.enabled;
        config.app.elements.detail.checked = config.app.detail.enabled;
        config.app.elements.smooth.value = String(config.app.smooth.value);
        config.app.elements.grid.value = config.app.gridmode.value;
        config.app.elements.axistitle.checked = config.app.axistitle.value;
        config.app.elements.canvassize.value = config.app.canvassize.mode;
        config.app.elements.chartcolors.value = config.app.chartcolors.mode;
        config.app.canvassize.apply();
        config.app.chartcolors.apply();
        config.app.elements.recordformat.value = config.app.recorder.format;
        /*  */
        config.app.elements.interval.value = config.app.interval.value;
        config.app.elements.calibration.value = config.app.calibration.value;
        config.app.elements.threshold.value = config.app.threshold.value;
        config.app.elements.range.value = config.app.sensitivity.factor;
        config.app.elements.range.nextElementSibling.value = (100 / config.app.sensitivity.factor).toFixed(1) + '%';
        /*  */
        document.documentElement.setAttribute("data-stats", String(config.app.showstats.enabled));
        config.app.layout.apply();
      },
      "sanitize": function (input) {
        const output = {};
        const clamp = function (e, min, max) {
          const value = parseInt(e);
          return isNaN(value) ? null : Math.min(Math.max(value, min), max);
        };
        const pick = function (e, list) {return list.indexOf(e) !== -1 ? e : null};
        const flag = function (e) {return typeof e === "boolean" ? e : null};
        /*  */
        const rules = {
          "theme-default": function (e) {return pick(e, ["system", "light", "dark"])},
          "history": function (e) {return pick(parseInt(e), [30, 120, 600])},
          "decimals": function (e) {return pick(parseInt(e), [0, 1, 2])},
          "start-paused": flag,
          "rawaudio": flag,
          "audioworklet": flag,
          "scriptprocessor": flag,
          "show-monitor": flag,
          "show-stats": flag,
          "show-detail": flag,
          "show-badge": flag,
          "show-claps": flag,
          "smooth": flag,
          "grid": flag,
          "grid-mode": function (e) {return pick(e, ["none", "vertical", "horizontal", "both"])},
          "axis-title": flag,
          "canvas-size": function (e) {return pick(e, ["responsive", "fixed-height", "fixed-width", "fixed-both"])},
          "chart-colors": function (e) {return pick(e, ["normal", "lighter", "dimmer", "faded"])},
          "record-format": function (e) {return pick(e, ["csv", "txt"])},
          "interval": function (e) {return clamp(e, 1, 10000)},
          "calibration": function (e) {return clamp(e, 0, 120)},
          "threshold": function (e) {return clamp(e, 0, 120)},
          "sensitivity-factor": function (e) {return clamp(e, 1, 11)}
        };
        /*  */
        for (const key in input) {
          if (typeof rules[key] === "function") {
            const value = rules[key](input[key]);
            if (value !== null) output[key] = value;
          }
        }
        /*  */
        return output;
      },
      "export": function () {
        const settings = {};
        /*  */
        for (const key of config.app.settings.keys) {
          const value = config.storage.read(key);
          if (value !== undefined) settings[key] = value;
        }
        /*  */
        const envelope = {
          "format": 1,
          "settings": settings,
          "app": "sound-meter"
        };
        const blob = new Blob([JSON.stringify(envelope, null, 2)], {"type": "application/json"});
        const link = document.createElement("a");
        /*  */
        link.setAttribute("href", URL.createObjectURL(blob));
        link.setAttribute("download", "sound-meter-settings.json");
        document.body.appendChild(link);
        link.click();
        link.remove();
        /*  */
        window.setTimeout(function () {URL.revokeObjectURL(link.href)}, 1000);
      },
      "import": function (e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        /*  */
        const reader = new FileReader();
        reader.onload = function () {
          try {
            const envelope = JSON.parse(reader.result);
            if (envelope && envelope.app === "sound-meter" && envelope.format === 1 && envelope.settings) {
              const clean = config.app.settings.sanitize(envelope.settings);
              if (!Object.keys(clean).length) {
                window.alert("No valid settings found in the file!");
                return;
              }
              for (const key in clean) config.storage.write(key, clean[key]);
              window.setTimeout(function () {document.location.reload()}, 300);
            } else {
              window.alert("Invalid settings file!");
            }
          } catch (e) {
            window.alert("Invalid settings file!");
          }
        };
        /*  */
        reader.readAsText(file);
        e.target.value = '';
      },
      "reset": function () {
        if (window.confirm("Reset all settings to their defaults?")) {
          chrome.storage.local.clear(function () {
            config.storage.local = {};
            document.location.reload();
          });
        }
      }
    },
    "update": {
      "chart": {
        "color": function (e, theme) {
          const color = theme === "light" ? "#262626" : "#ebebeb";
          const rgb = theme === "light" ? "rgb(0 0 0 / 10%)" : "rgb(255 255 255 / 10%)";
          /*  */
          const _update = function (obj) {
            for (const key in obj) {
              if (Object.prototype.hasOwnProperty.call(obj, key)) {
                if (key === "color" && typeof obj[key] === "string") {
                  obj[key] = obj[key].startsWith("rgb") ? rgb : color;
                } else if (typeof obj[key] === "object" && obj[key] !== null) {
                  _update(obj[key]);
                }
              }
            }
          }
          /*  */
          _update(e);
        }
      }
    },
    "chartstyle": {
      "apply": function () {
        const tension = config.app.smooth.value ? 0.4 : 0;
        const mode = config.app.gridmode.value;
        const titles = config.app.axistitle.value;
        const vertical = mode === "vertical" || mode === "both";
        const horizontal = mode === "horizontal" || mode === "both";
        /*  */
        for (const dataset of config.app.variable.data.datasets) dataset.tension = tension;
        for (const key in OPTIONS.scales) {
          if (Object.prototype.hasOwnProperty.call(OPTIONS.scales, key)) {
            const scale = OPTIONS.scales[key];
            if (scale.grid) {
              scale.grid.display = key === "x" ? vertical : horizontal;
              scale.grid.drawOnChartArea = false;
            }
            if (scale.title) scale.title.display = titles;
          }
        }
        /*  */
        if (window.soundchart) window.soundchart.update();
      }
    },
    "freeze": {
      "active": false,
      "suffix": "  ·  frozen",
      "toggle": function () {
        config.app.freeze.active = !config.app.freeze.active;
        document.documentElement.setAttribute("data-frozen", String(config.app.freeze.active));
        /*  */
        const text = config.app.elements.level.textContent.split(config.app.freeze.suffix).join("");
        config.app.elements.level.textContent = config.app.freeze.active ? text + config.app.freeze.suffix : text;
      }
    },
    "layout": {
      "apply": function () {
        let extra = 0;
        /*  */
        if (config.app.showstats.enabled) extra += 36;
        document.documentElement.style.setProperty("--meter-extra", extra + "px");
      },
      "refresh": function () {
        config.app.layout.apply();
        config.app.canvassize.apply();
        if (window.soundchart && document.documentElement.getAttribute("view") !== "settings") window.soundchart.resize();
      }
    },
    "stats": {
      "claps": 0,
      "lastclap": 0,
      "apply": function () {
        const data = window.soundchart ? window.soundchart.data.datasets[0].data : [];
        const count = data.length;
        const decimals = config.app.decimals.count;
        const format = function (e) {return e.toFixed(decimals)};
        let text = '';
        /*  */
        if (count) {
          let energy = 0;
          const sorted = data.slice(0).sort(function (a, b) {return a - b});
          for (const value of data) energy += Math.pow(10, value / 10);
          const laeq = 10 * Math.log10(energy / count);
          const l10 = sorted[Math.min(count - 1, Math.floor(count * 0.9))];
          const l50 = sorted[Math.min(count - 1, Math.floor(count * 0.5))];
          const l90 = sorted[Math.min(count - 1, Math.floor(count * 0.1))];
          text = "LAeq " + format(laeq) + "  |  L10 " + format(l10) + "  |  L50 " + format(l50) + "  |  L90 " + format(l90) + " dB";
        }
        /*  */
        if (config.app.claps.enabled) text += (text ? "  |  " : '') + "Claps " + config.app.stats.claps;
        config.app.elements.stats.textContent = text || "—";
      }
    },
    "badge": {
      "last": 0,
      "push": function (value) {
        if (config.port.name === "webapp" || !config.app.showbadge.enabled || !config.app.soundmeter.running) return;
        const now = Date.now();
        /*  */
        if (now - config.app.badge.last < 1000) return;
        config.app.badge.last = now;
        config.storage.write("badge", String(Math.round(value)));
      },
      "clear": function () {
        if (config.port.name === "webapp") return;
        config.app.badge.last = 0;
        config.storage.write("badge", '');
      }
    },
    "snapshot": {
      "save": function () {
        const text = config.app.recorder.header() + config.app.recorder.row();
        const type = config.app.recorder.format === "csv" ? "text/csv" : "text/plain";
        const blob = new Blob([text], {"type": type});
        const link = document.createElement("a");
        /*  */
        link.setAttribute("href", URL.createObjectURL(blob));
        link.setAttribute("download", "sound-meter-snapshot." + config.app.recorder.format);
        document.body.appendChild(link);
        link.click();
        link.remove();
        /*  */
        window.setTimeout(function () {URL.revokeObjectURL(link.href)}, 1000);
      },
      "copy": function () {
        const text = config.app.recorder.header("txt") + config.app.recorder.row("txt");
        const element = config.app.elements.copysnapshot;
        const done = function () {
          window.clearTimeout(element.timer);
          element.classList.remove("copied");
          void element.offsetWidth;
          element.classList.add("copied");
          element.timer = window.setTimeout(function () {element.classList.remove("copied")}, 900);
        };
        const failure = function () {window.alert("Clipboard is not available!")};
        /*  */
        if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, failure);
        else failure();
      }
    },
    "wizard": {
      "active": false,
      "sampling": false,
      "samples": [],
      "timer": null,
      "endat": 0,
      "result": null,
      "build": function () {
        const card = document.createElement("div");
        const close = document.createElement("span");
        const title = document.createElement("div");
        const text = document.createElement("p");
        const row = document.createElement("div");
        const input = document.createElement("input");
        const measure = document.createElement("span");
        const progress = document.createElement("p");
        const apply = document.createElement("span");
        const cancel = document.createElement("span");
        /*  */
        card.className = "wizardcard";
        close.className = "wizardclose";
        close.title = "Close the wizard";
        close.textContent = "×";
        close.setAttribute("role", "button");
        close.setAttribute("tabindex", "0");
        close.setAttribute("aria-label", "Close the wizard");
        title.className = "wizardtitle";
        title.textContent = "Calibration wizard";
        text.textContent = "Hold a steady sound, or let the room sit quiet. Enter the dB value shown on a trusted reference meter, then press Measure. The wizard samples the display for 5 seconds and adjusts the calibration offset.";
        row.className = "wizardrow";
        input.type = "number";
        input.id = "wizard-value";
        input.min = "0";
        input.max = "120";
        input.placeholder = "dB";
        measure.className = "action";
        measure.title = "Sample the display for 5 seconds";
        measure.textContent = "Measure";
        measure.setAttribute("role", "button");
        measure.setAttribute("tabindex", "0");
        progress.textContent = " ";
        apply.className = "action";
        apply.title = "Set the calibration to the computed value";
        apply.textContent = "Apply";
        apply.setAttribute("role", "button");
        apply.setAttribute("tabindex", "0");
        cancel.className = "action";
        cancel.title = "Discard and close the wizard";
        cancel.textContent = "Cancel";
        cancel.setAttribute("role", "button");
        cancel.setAttribute("tabindex", "0");
        /*  */
        row.appendChild(input);
        row.appendChild(measure);
        row.appendChild(apply);
        row.appendChild(cancel);
        card.appendChild(close);
        card.appendChild(title);
        card.appendChild(text);
        card.appendChild(row);
        card.appendChild(progress);
        document.body.appendChild(card);
        /*  */
        config.app.elements.wizardcard = card;
        config.app.elements.wizardclose = close;
        config.app.elements.wizardtext = text;
        config.app.elements.wizardinput = input;
        config.app.elements.wizardmeasure = measure;
        config.app.elements.wizardprogress = progress;
        config.app.elements.wizardapply = apply;
        config.app.elements.wizardcancel = cancel;
      },
      "open": function () {
        config.app.wizard.active = true;
        config.app.wizard.result = null;
        config.app.elements.wizardinput.value = '';
        config.app.elements.wizardprogress.textContent = " ";
        config.app.elements.wizardapply.textContent = "Apply";
        document.documentElement.setAttribute("data-wizard", "true");
        config.app.elements.wizardinput.focus();
      },
      "close": function () {
        if (config.app.wizard.timer) window.clearInterval(config.app.wizard.timer);
        config.app.wizard.timer = null;
        config.app.wizard.active = false;
        config.app.wizard.sampling = false;
        config.app.wizard.samples = [];
        document.documentElement.setAttribute("data-wizard", "false");
      },
      "measure": function () {
        if (!config.app.soundmeter.running) {
          config.app.elements.wizardprogress.textContent = "Start the meter first!";
          return;
        }
        const reference = parseFloat(config.app.elements.wizardinput.value);
        if (isNaN(reference) || reference <= 0 || reference > 120) {
          config.app.elements.wizardprogress.textContent = "Enter a dB value between 0 and 120!";
          return;
        }
        /*  */
        if (config.app.wizard.timer) window.clearInterval(config.app.wizard.timer);
        config.app.wizard.sampling = true;
        config.app.wizard.samples = [];
        config.app.wizard.endat = Date.now() + 5000;
        config.app.elements.wizardapply.textContent = "Apply";
        config.app.wizard.timer = window.setInterval(config.app.wizard.tick, 100);
      },
      "tick": function () {
        const remaining = (config.app.wizard.endat - Date.now()) / 1000;
        /*  */
        if (remaining <= 0) {
          window.clearInterval(config.app.wizard.timer);
          config.app.wizard.timer = null;
          config.app.wizard.finish();
          return;
        }
        /*  */
        config.app.wizard.samples.push(config.app.soundmeter.sound.db);
        config.app.elements.wizardprogress.textContent = "Measuring... " + remaining.toFixed(1) + "s";
      },
      "finish": function () {
        const samples = config.app.wizard.samples;
        const reference = parseFloat(config.app.elements.wizardinput.value);
        config.app.wizard.sampling = false;
        /*  */
        if (samples.length < 25 || isNaN(reference)) {
          config.app.elements.wizardprogress.textContent = "Not enough data, try again!";
          return;
        }
        /*  */
        let sum = 0;
        for (const value of samples) sum += value;
        const measured = sum / samples.length;
        const calibration = config.app.calibration.value;
        const result = Math.round(Math.min(Math.max(calibration + (reference - measured), 0), 120));
        config.app.wizard.result = result;
        /*  */
        config.app.elements.wizardprogress.textContent = "Measured " + measured.toFixed(1) + " dB · calibration " + calibration + " → " + result + ". Press Apply to set.";
      },
      "apply": function () {
        if (config.app.wizard.result === null) {
          config.app.elements.wizardprogress.textContent = "Measure first!";
          return;
        }
        /*  */
        config.app.calibration.value = config.app.wizard.result;
        config.app.elements.calibration.value = config.app.wizard.result;
        config.app.wizard.close();
      }
    },
    "recorder": {
      "active": false,
      "writer": null,
      "rows": [],
      "picking": false,
      get format () {return config.storage.read("record-format") === "txt" ? "txt" : "csv"},
      "header": function (format) {
        const kind = format || config.app.recorder.format;
        if (kind === "csv") return "time,elapsed,input_db,output_db,noise_db,min_db,max_db,average_db\n";
        return "time  +elapsed  in dB (raw)  out dB (displayed)  noise dB  min dB  max dB  avg dB\n";
      },
      "row": function (format) {
        const sound = config.app.soundmeter.sound;
        const now = new Date();
        const kind = format || config.app.recorder.format;
        const decimals = config.app.decimals.count;
        const pad = function (e) {return (e < 10 ? "0" : '') + e};
        const value = function (e) {return (e === null || e === undefined || isNaN(e) ? 0 : e).toFixed(decimals)};
        const clock = pad(now.getHours()) + ":" + pad(now.getMinutes()) + ":" + pad(now.getSeconds());
        /*  */
        if (kind === "csv") {
          return clock + "," + sound.duration + "," + value(sound.rawdb) + "," + value(sound.db) + "," + value(sound.noise) + "," + value(sound.min) + "," + value(sound.max) + "," + value(sound.average) + "\n";
        }
        /*  */
        return clock + "  +" + sound.duration + "  in " + value(sound.rawdb) + " dB  out " + value(sound.db) + " dB  noise " + value(sound.noise) + " dB  min " + value(sound.min) + " dB  max " + value(sound.max) + " dB  avg " + value(sound.average) + " dB\n";
      },
      "start": function () {
        if (config.app.recorder.picking || config.app.recorder.active || !config.app.soundmeter.running) return;
        const stamp = new Date();
        const pad = function (e) {return (e < 10 ? "0" : '') + e};
        const name = "sound-meter-recording-" + stamp.getFullYear() + pad(stamp.getMonth() + 1) + pad(stamp.getDate()) + "-" + pad(stamp.getHours()) + pad(stamp.getMinutes()) + pad(stamp.getSeconds()) + "." + config.app.recorder.format;
        const types = config.app.recorder.format === "csv" ? [{"description": "Recording (CSV)", "accept": {"text/csv": [".csv"]}}] : [{"description": "Recording (TXT)", "accept": {"text/plain": [".txt"]}}];
        /*  */
        if (window.showSaveFilePicker) {
          config.app.recorder.picking = true;
          window.showSaveFilePicker({"suggestedName": name, "types": types}).then(function (handle) {
            return handle.createWritable();
          }).then(function (writer) {
            if (!config.app.soundmeter.running) {
              config.app.recorder.picking = false;
              writer.close().catch(function () {});
              return;
            }
            config.app.recorder.writer = writer;
            config.app.recorder.active = true;
            config.app.recorder.picking = false;
            document.documentElement.setAttribute("data-recording", "true");
            return writer.write(config.app.recorder.header());
          }).catch(function () {config.app.recorder.picking = false});
        } else {
          config.app.recorder.rows = [config.app.recorder.header()];
          config.app.recorder.active = true;
          document.documentElement.setAttribute("data-recording", "true");
        }
      },
      "stop": function () {
        config.app.recorder.active = false;
        document.documentElement.setAttribute("data-recording", "false");
        /*  */
        if (config.app.recorder.writer) {
          const writer = config.app.recorder.writer;
          config.app.recorder.writer = null;
          writer.close().catch(function () {});
        } else if (config.app.recorder.rows.length) {
          const type = config.app.recorder.format === "csv" ? "text/csv" : "text/plain";
          const blob = new Blob(config.app.recorder.rows, {"type": type});
          const link = document.createElement("a");
          /*  */
          config.app.recorder.rows = [];
          link.setAttribute("href", URL.createObjectURL(blob));
          link.setAttribute("download", "sound-meter-recording." + config.app.recorder.format);
          document.body.appendChild(link);
          link.click();
          link.remove();
          /*  */
          window.setTimeout(function () {URL.revokeObjectURL(link.href)}, 1000);
        }
      },
      "tick": function () {
        if (!config.app.recorder.active || !config.app.soundmeter.running) return;
        const line = config.app.recorder.row();
        /*  */
        if (config.app.recorder.writer) {
          config.app.recorder.writer.write(line).catch(function () {config.app.recorder.stop()});
        } else {
          config.app.recorder.rows.push(line);
        }
      }
    },
    "start": function () {
      if (config.app.analyser) delete config.app.analyser;
      if (config.app.microphone) delete config.app.microphone;
      if (config.app.audiocontext) delete config.app.audiocontext;
      if (config.app.interval.instance) window.clearInterval(config.app.interval.instance);
      if (config.port.name === "popup") config.app.variable.options.layout.padding.bottom = 58;
      if (config.app.soundmeter.api.audioworklet.instance) delete config.app.soundmeter.api.audioworklet.instance;
      if (config.app.soundmeter.api.scriptprocessor.instance) delete config.app.soundmeter.api.scriptprocessor.instance;
      /*  */
      config.app.settings.sync();
      config.app.theme.listen();
      config.app.theme.apply(config.app.themedefault.mode);
      config.app.chartstyle.apply();
      /*  */
      if (!config.app.showbadge.enabled && config.storage.read("badge")) config.app.badge.clear();
      /*  */
      if (config.app.session.paused) {
        config.app.soundmeter.running = false;
        config.app.soundmeter.initchart();
        config.app.soundmeter.update();
        config.app.elements.loader.style.display = "none";
        document.documentElement.setAttribute("data-paused", "true");
        document.documentElement.setAttribute("data-running", "false");
        /*  */
        config.app.badge.clear();
        config.app.elements.monitorcard.style.display = config.app.show.monitor ? "flex": "none";
        config.app.soundmeter.monitor.apply();
        config.app.soundmeter.monitor.draw();
      } else {
        config.app.soundmeter.start();
      }
    },
    "soundmeter": {
      "buffer": [],
      "running": false,
      "chartready": false,
      "stream": null,
      "pausedat": null,
      "generation": 0,
      "sound": {
        "db": 0,
        "min": null,
        "max": null,
        "diff": 0,
        "noise": 0,
        "start": 0,
        "average": 0,
        "smoothed": 0,
        "lastmetrics": 0,
        "rawdb": 0,
        "duration": 0,
        "normalized": 0
      },
      "ongone": function () {
        if (!config.app.soundmeter.running) return;
        config.app.soundmeter.pause();
        document.documentElement.setAttribute("data-paused", "false");
        /*  */
        config.app.elements.progress.textContent = "Microphone disconnected! Press play to try again.";
        config.app.elements.loader.style.display = "block";
      },
      "onmute": function () {
        if (!config.app.soundmeter.running) return;
        config.app.soundmeter.pause();
        document.documentElement.setAttribute("data-paused", "false");
        /*  */
        config.app.elements.progress.textContent = "Microphone is muted! Unmute it and press play to try again.";
        config.app.elements.loader.style.display = "block";
      },
      "detach": function () {
        if (config.app.soundmeter.stream) {
          for (const track of config.app.soundmeter.stream.getTracks()) {
            track.removeEventListener("ended", config.app.soundmeter.ongone);
            track.removeEventListener("mute", config.app.soundmeter.onmute);
          }
        }
      },
      "register": function (e, f, c) {
        config.app.soundmeter.stream = e;
        for (const track of e.getTracks()) {
          track.addEventListener("ended", config.app.soundmeter.ongone);
          track.addEventListener("mute", config.app.soundmeter.onmute);
        }
        config.app.audiocontext = new AudioContext();
        if (config.app.audiocontext.state === "suspended") config.app.audiocontext.resume().catch(function (e) {config.app.soundmeter.error(e)});
        config.app.analyser = config.app.audiocontext.createAnalyser();
        config.app.microphone = config.app.audiocontext.createMediaStreamSource(e);
        /*  */
        config.app.analyser.fftSize = f;
        config.app.analyser.smoothingTimeConstant = c;
        config.app.microphone.connect(config.app.analyser);
        config.app.soundmeter.monitor.draw();
      },
      "render": function () {
        if (config.app.interval.instance) window.clearInterval(config.app.interval.instance);
        config.app.interval.instance = window.setInterval(function () {
          if (config.app.engine.audioworklet) {
            if (config.app.soundmeter.api.audioworklet.instance) {
              config.app.soundmeter.api.audioworklet.instance.port.postMessage({"ping": true});
            }
          } else {
            config.app.soundmeter.update();
          }
        }, config.app.interval.value);
      },
      "error": async function (e) {
        config.app.soundmeter.running = false;
        config.app.soundmeter.pausedat = Date.now();
        document.documentElement.setAttribute("data-paused", "false");
        document.documentElement.setAttribute("data-running", "false");
        config.app.elements.loader.style.display = "block";
        /*  */
        config.app.badge.clear();
        if (config.app.interval.instance) window.clearInterval(config.app.interval.instance);
        config.app.interval.instance = null;
        /*  */
        config.app.recorder.stop();
        /*  */
        config.app.soundmeter.detach();
        if (config.app.soundmeter.stream) {
          for (const track of config.app.soundmeter.stream.getTracks()) track.stop();
          config.app.soundmeter.stream = null;
        }
        /*  */
        if (config.app.soundmeter.api.audioworklet.instance) delete config.app.soundmeter.api.audioworklet.instance;
        if (config.app.soundmeter.api.scriptprocessor.instance) delete config.app.soundmeter.api.scriptprocessor.instance;
        /*  */
        if (config.app.audiocontext) {
          config.app.audiocontext.close();
          delete config.app.audiocontext;
          delete config.app.analyser;
          delete config.app.microphone;
        }
        /*  */
        const generation = config.app.soundmeter.generation;
        const denied = e && e.message && e.message.indexOf("denied") !== -1;
        const error = e && (e.name === "NotAllowedError" || e.name === "SecurityError" || denied);
        let permission = null;
        /*  */
        try {
          permission = await navigator.permissions.query({"name": "microphone"});
        } catch (e) {}
        /*  */
        if (generation !== config.app.soundmeter.generation) return;
        /*  */
        if (e && e.name === "NotFoundError") {
          config.app.elements.progress.textContent = "No microphone found! Please connect a microphone and try again.";
        } else if (e && e.name === "NotReadableError") {
          config.app.elements.progress.textContent = "Microphone is busy! Please close the other app using it and try again.";
        } else if (error) {
          config.app.elements.progress.textContent = "Microphone permission is denied by the system (OS)! Please adjust the permission and try again.";
        } else if (e) {
          config.app.elements.progress.textContent = "Microphone error: " + e.message;
        }
        /*  */
        if (permission && permission.state === "denied") {
          config.app.elements.progress.textContent = "Microphone permission is denied! Please adjust the permission and try again.";
          /*  */
          if (config.port.name !== "webapp") {
            window.alert("Microphone permission is denied!\nPlease adjust the permission and try again.");
            chrome.tabs.create({"url": config.addon.microphone, "active": true});
          }
        }
      },
      "metrics": function (target, started) {
        const now = performance.now();
        const elapsed = config.app.soundmeter.sound.lastmetrics ? now - config.app.soundmeter.sound.lastmetrics : config.app.interval.value;
        config.app.soundmeter.sound.lastmetrics = now;
        /*
          decay is time-based (reference: the 250ms default interval), so the
          smoothing time constant stays the same at every sampling rate
        */
        const decay = Math.pow(0.80 * (config.app.sensitivity.factor / 10), elapsed / 250);
        config.app.soundmeter.sound.smoothed = Math.max(target, decay * config.app.soundmeter.sound.smoothed);
        config.app.soundmeter.sound.smoothed = config.app.soundmeter.sound.smoothed !== Infinity ? config.app.soundmeter.sound.smoothed : 1;
        config.app.soundmeter.sound.smoothed = config.app.soundmeter.sound.smoothed !== 0 ? config.app.soundmeter.sound.smoothed : 1;
        /*  */
        let result = {};
        result.a = +20 * Math.log10(config.app.soundmeter.sound.smoothed);
        result.b = -15 * Math.log10(config.app.sensitivity.factor);
        result.c =  config.app.calibration.value;
        /*  */
        config.app.soundmeter.sound.db = result.a + result.b + result.c;
        /*  */
        const raw = 20 * Math.log10(Math.max(target, 1e-6));
        config.app.soundmeter.sound.rawdb = (isNaN(raw) ? -120 : raw) + result.b + result.c;
        /*  */
        if (config.app.soundmeter.sound.min === null) config.app.soundmeter.sound.min = config.app.soundmeter.sound.db;
        if (config.app.soundmeter.sound.max === null) config.app.soundmeter.sound.max = config.app.soundmeter.sound.db;
        config.app.soundmeter.sound.min = Math.min(config.app.soundmeter.sound.min, config.app.soundmeter.sound.db);
        config.app.soundmeter.sound.max = Math.max(config.app.soundmeter.sound.max, config.app.soundmeter.sound.db);
        /*  */
        if (started) {
          if (!config.app.soundmeter.buffer.length) config.app.soundmeter.buffer = new Array(config.app.engine.audioworklet ? 30 : 125).fill(config.app.soundmeter.sound.db);
          config.app.soundmeter.buffer.push(config.app.soundmeter.sound.db);
          config.app.soundmeter.buffer.shift();
          const peak = config.app.soundmeter.buffer.max();
          /*  */
          config.app.soundmeter.sound.average = config.app.soundmeter.buffer.average();
          config.app.soundmeter.sound.diff = config.app.soundmeter.sound.db - config.app.soundmeter.sound.average;
          config.app.soundmeter.sound.normalized = peak !== 0 ? Math.max(0, Math.min(1, peak > 0 ? config.app.soundmeter.sound.db / peak : peak / config.app.soundmeter.sound.db)) : 0;
          config.app.soundmeter.sound.noise = config.app.soundmeter.sound.db - (config.app.soundmeter.sound.diff < 0 ? 0 : config.app.soundmeter.sound.diff);
          /*  */
          if (config.app.claps.enabled && now - config.app.stats.lastclap > 400) {
            if (config.app.soundmeter.sound.db - config.app.soundmeter.sound.average > 15) {
              config.app.stats.lastclap = now;
              config.app.stats.claps++;
            }
          }
        }
      },
      "initchart": function () {
        const count = config.app.history.count;
        /*  */
        config.app.soundmeter.sound.db = config.app.calibration.value;
        config.app.soundmeter.sound.noise = config.app.calibration.value - 2;
        config.app.soundmeter.sound.start = Date.now();
        config.app.soundmeter.sound.min = null;
        config.app.soundmeter.sound.max = null;
        config.app.soundmeter.sound.average = 0;
        config.app.soundmeter.sound.smoothed = 0;
        config.app.soundmeter.sound.rawdb = config.app.calibration.value;
        config.app.soundmeter.pausedat = config.app.soundmeter.running ? null : Date.now();
        config.app.soundmeter.buffer = config.app.engine.audioworklet ? new Array(30).fill(config.app.calibration.value) : new Array(125).fill(0);
        config.app.stats.claps = 0;
        config.app.stats.lastclap = 0;
        /*  */
        for (let i = 0; i < count; i++) config.app.variable.data.labels.push((i + 1) + '');
        for (let i = 0; i < count; i++) config.app.variable.data.datasets[0].data.push(config.app.calibration.value);
        for (let i = 0; i < count; i++) config.app.variable.data.datasets[1].data.push(config.app.calibration.value);
        for (let i = 0; i < count; i++) config.app.variable.data.datasets[2].data.push(0);
        for (let i = 0; i < count; i++) config.app.variable.data.datasets[3].data.push(35);
        for (let i = 0; i < count; i++) config.app.variable.data.datasets[4].data.push(36.1);
        for (let i = 0; i < count; i++) config.app.variable.data.datasets[5].data.push(65);
        for (let i = 0; i < count; i++) config.app.variable.data.datasets[6].data.push(66.1);
        for (let i = 0; i < count; i++) config.app.variable.data.datasets[7].data.push(100);
        for (let i = 0; i < count; i++) config.app.variable.data.datasets[8].data.push(101.1);
        for (let i = 0; i < count; i++) config.app.variable.data.datasets[9].data.push(120);
        /*  */
        window.soundchart = new Chart(config.app.elements.context, config.app.variable);
        config.app.soundmeter.chartready = true;
      },
      "start": function () {
        config.app.soundmeter.running = true;
        config.app.soundmeter.generation++;
        config.app.soundmeter.sound.lastmetrics = 0;
        document.documentElement.setAttribute("data-paused", "false");
        document.documentElement.setAttribute("data-running", "true");
        /*  */
        if (!config.app.soundmeter.chartready) {
          config.app.soundmeter.initchart();
          config.app.soundmeter.update();
        }
        /*  */
        if (config.app.soundmeter.pausedat !== null) {
          config.app.soundmeter.sound.start += Date.now() - config.app.soundmeter.pausedat;
          config.app.soundmeter.pausedat = null;
        } else if (config.app.engine.audioworklet) {
          config.app.soundmeter.buffer = new Array(30).fill(config.app.calibration.value);
        } else {
          config.app.soundmeter.buffer = new Array(125).fill(0);
          config.app.soundmeter.api.scriptprocessor.count = 0;
          config.app.soundmeter.api.scriptprocessor.started = false;
        }
        /*  */
        config.app.elements.loader.style.display = "block";
        config.app.elements.range.value = config.app.sensitivity.factor;
        config.app.elements.range.nextElementSibling.value = (100 / config.app.sensitivity.factor).toFixed(1) + '%';
        /*  */
        config.app.elements.monitor.checked = config.app.show.monitor;
        config.app.elements.monitorcard.style.display = config.app.show.monitor ? "flex": "none";
        config.app.soundmeter.monitor.apply();
        config.app.soundmeter.monitor.draw();
        /*  */
        if (navigator.mediaDevices) {
          const audio = config.app.rawaudio.enabled ? {
            "autoGainControl": false,
            "echoCancellation": false,
            "noiseSuppression": false
          } : true;
          const process = config.app.engine.audioworklet ? config.app.soundmeter.api.audioworklet.engine : config.app.soundmeter.api.scriptprocessor.engine;
          const generation = config.app.soundmeter.generation;
          const guard = function (e) {
            if (generation !== config.app.soundmeter.generation || !config.app.soundmeter.running) {
              if (e) e.getTracks().forEach(function (track) {track.stop()});
              return;
            }
            process(e);
          };
          /*  */
          const failure = function (e) {
            if (generation !== config.app.soundmeter.generation || !config.app.soundmeter.running) return;
            config.app.soundmeter.error(e);
          };
          /*  */
          navigator.mediaDevices.getUserMedia({"audio": audio}).then(guard).catch(failure);
        } else {
          config.app.elements.progress.textContent = "Error! navigator.mediaDevices is not supported!";
        }
      },
      "pause": function () {
        config.app.soundmeter.running = false;
        config.app.soundmeter.generation++;
        config.app.soundmeter.pausedat = Date.now();
        document.documentElement.setAttribute("data-paused", "true");
        document.documentElement.setAttribute("data-running", "false");
        config.app.elements.loader.style.display = "none";
        /*  */
        config.app.badge.clear();
        if (config.app.interval.instance) window.clearInterval(config.app.interval.instance);
        config.app.interval.instance = null;
        /*  */
        config.app.soundmeter.detach();
        if (config.app.soundmeter.stream) {
          for (const track of config.app.soundmeter.stream.getTracks()) track.stop();
          config.app.soundmeter.stream = null;
        }
        /*  */
        if (config.app.soundmeter.api.audioworklet.instance) delete config.app.soundmeter.api.audioworklet.instance;
        if (config.app.soundmeter.api.scriptprocessor.instance) delete config.app.soundmeter.api.scriptprocessor.instance;
        /*  */
        if (config.app.audiocontext) {
          config.app.audiocontext.close();
          delete config.app.audiocontext;
          delete config.app.analyser;
          delete config.app.microphone;
        }
      },
      "rebuild": function () {
        const state = {
          "db": config.app.soundmeter.sound.db,
          "min": config.app.soundmeter.sound.min,
          "max": config.app.soundmeter.sound.max,
          "buffer": config.app.soundmeter.buffer,
          "start": config.app.soundmeter.sound.start,
          "noise": config.app.soundmeter.sound.noise,
          "pausedat": config.app.soundmeter.pausedat,
          "average": config.app.soundmeter.sound.average,
          "smoothed": config.app.soundmeter.sound.smoothed,
          "rawdb": config.app.soundmeter.sound.rawdb,
          "claps": config.app.stats.claps,
          "lastclap": config.app.stats.lastclap
        };
        /*  */
        const count = config.app.history.count;
        const traces = config.app.variable.data.datasets.map(function (dataset) {return dataset.data.slice(0)});
        const keep = Math.min(count, traces[0].length);
        /*  */
        if (window.soundchart) window.soundchart.destroy();
        window.soundchart = null;
        /*  */
        config.app.variable.data.labels.length = 0;
        for (const dataset of config.app.variable.data.datasets) dataset.data.length = 0;
        /*  */
        config.app.soundmeter.chartready = false;
        config.app.soundmeter.initchart();
        /*
          history change: overlay the preserved samples onto the fresh seed
          and pad the front, so the trace survives instead of resetting
        */
        const skip = count - keep;
        config.app.variable.data.datasets.forEach(function (dataset, index) {
          const trace = traces[index];
          for (let i = 0; i < keep; i++) dataset.data[skip + i] = trace[i + trace.length - keep];
        });
        /*  */
        config.app.soundmeter.sound.db = state.db;
        config.app.soundmeter.sound.min = state.min;
        config.app.soundmeter.sound.max = state.max;
        config.app.soundmeter.sound.start = state.start;
        config.app.soundmeter.sound.noise = state.noise;
        config.app.soundmeter.sound.average = state.average;
        config.app.soundmeter.sound.smoothed = state.smoothed;
        config.app.soundmeter.sound.rawdb = state.rawdb;
        /*  */
        config.app.soundmeter.pausedat = state.pausedat;
        config.app.soundmeter.buffer = state.buffer;
        config.app.stats.claps = state.claps;
        config.app.stats.lastclap = state.lastclap;
        config.app.soundmeter.update();
      },
      "readout": function () {
        const decimals = config.app.decimals.count;
        const format = function (e) {return (e === null ? 0 : e).toFixed(decimals)};
        const db = format(config.app.soundmeter.sound.db);
        /*  */
        if (config.app.detail.enabled) {
          const estimate = 0.00002 * Math.pow(10, config.app.soundmeter.sound.db / 20);
          config.app.elements.level.textContent = db + "dB - Raw " + format(config.app.soundmeter.sound.rawdb) + " - ≈ " + Number(estimate.toPrecision(2)) + " Pa";
        } else {
          config.app.elements.level.textContent = db + "dB";
        }
      },
      "update": function () {
        const anchor = config.app.soundmeter.pausedat !== null ? config.app.soundmeter.pausedat : Date.now();
        const elapsed = Math.floor((anchor - config.app.soundmeter.sound.start) / 1000);
        const seconds = elapsed % 60;
        const minutes = Math.floor(elapsed / 60) % 60;
        const hours = Math.floor(elapsed / 3600);
        const decimals = config.app.decimals.count;
        const pad = function (e) {return (e < 10 ? "0" : '') + e};
        const format = function (e) {return (e === null ? 0 : e).toFixed(decimals)};
        /*  */
        config.app.soundmeter.sound.duration = pad(hours) + ":" + pad(minutes) + ":" + pad(seconds);
        config.app.elements.duration.textContent = config.app.soundmeter.sound.duration;
        /*  */
        if (!config.app.freeze.active) {
          config.app.elements.db.textContent = format(config.app.soundmeter.sound.db);
          config.app.elements.min.textContent = format(config.app.soundmeter.sound.min);
          config.app.elements.max.textContent = format(config.app.soundmeter.sound.max);
          config.app.elements.noise.textContent = format(config.app.soundmeter.sound.noise);
          config.app.elements.average.textContent = format(config.app.soundmeter.sound.average);
          config.app.elements.normalized.textContent = format(config.app.soundmeter.sound.normalized);
          config.app.soundmeter.readout();
          /*  */
          if (config.app.showstats.enabled) config.app.stats.apply();
        }
        /*  */
        document.documentElement.setAttribute("data-alert", config.app.threshold.value > 0 && config.app.soundmeter.sound.db >= config.app.threshold.value ? "true" : "false");
        config.app.badge.push(config.app.soundmeter.sound.db);
        /*  */
        window.soundchart.data.datasets[0].data.push(config.app.soundmeter.sound.db);
        window.soundchart.data.datasets[0].data.shift();
        window.soundchart.data.datasets[1].data.push(config.app.soundmeter.sound.noise + 2);
        window.soundchart.data.datasets[1].data.shift();
        /*  */
        config.app.recorder.tick();
        /*  */
        window.soundchart.update();
      },
      "monitor": {
        "raf": null,
        "scale": 0,
        "wave": null,
        "onclose": function () {
          config.app.show.monitor = false;
          config.app.elements.monitor.checked = false;
          config.app.elements.monitorcard.style.display = "none";
        },
        "ongrab": function (e) {
          if (e.button !== 0) return;
          const card = config.app.elements.monitorcard;
          const box = card.getBoundingClientRect();
          /*  */
          card.style.transform = "none";
          card.style.left = box.left + "px";
          card.style.top = box.top + "px";
          /*  */
          const frozen = card.getBoundingClientRect();
          const corner = (frozen.right - e.clientX) < 20 && (frozen.bottom - e.clientY) < 20;
          /*  */
          if (corner) config.app.soundmeter.monitor.onresizestart(e, frozen);
          else config.app.soundmeter.monitor.ondragstart(e, frozen);
        },
        "onresizestart": function (e, box) {
          config.app.soundmeter.monitor.resize = {"x": e.clientX, "y": e.clientY, "left": box.left, "top": box.top, "width": box.width, "height": box.height};
          /*  */
          window.addEventListener("pointermove", config.app.soundmeter.monitor.onresizemove);
          window.addEventListener("pointerup", config.app.soundmeter.monitor.onresizeend);
          window.addEventListener("pointercancel", config.app.soundmeter.monitor.onresizeend);
          e.preventDefault();
        },
        "ondragstart": function (e, box) {
          config.app.soundmeter.monitor.offset = {"x": e.clientX - box.left, "y": e.clientY - box.top};
          /*  */
          window.addEventListener("pointermove", config.app.soundmeter.monitor.ondragmove);
          window.addEventListener("pointerup", config.app.soundmeter.monitor.ondragend);
          window.addEventListener("pointercancel", config.app.soundmeter.monitor.ondragend);
          e.preventDefault();
        },
        "onresizeend": function (e) {
          window.removeEventListener("pointermove", config.app.soundmeter.monitor.onresizemove);
          window.removeEventListener("pointerup", config.app.soundmeter.monitor.onresizeend);
          window.removeEventListener("pointercancel", config.app.soundmeter.monitor.onresizeend);
          /*  */
          const box = config.app.elements.monitorcard.getBoundingClientRect();
          config.storage.write("monitor-size", {"width": box.width, "height": box.height});
        },
        "ondragmove": function (e) {
          const card = config.app.elements.monitorcard;
          const width = card.offsetWidth;
          const height = card.offsetHeight;
          /*  */
          const x = Math.min(Math.max(e.clientX - config.app.soundmeter.monitor.offset.x, 8), window.innerWidth - width - 8);
          const y = Math.min(Math.max(e.clientY - config.app.soundmeter.monitor.offset.y, 8), window.innerHeight - height - 8);
          /*  */
          card.style.left = x + "px";
          card.style.top = y + "px";
        },
        "onresizemove": function (e) {
          const state = config.app.soundmeter.monitor.resize;
          const card = config.app.elements.monitorcard;
          /*  */
          const width = Math.min(Math.max(state.width + (e.clientX - state.x), 160), window.innerWidth - state.left - 8);
          const height = Math.min(Math.max(state.height + (e.clientY - state.y), 120), window.innerHeight - state.top - 8);
          /*  */
          card.style.width = width + "px";
          card.style.height = height + "px";
        },
        "ondragend": function (e) {
          window.removeEventListener("pointermove", config.app.soundmeter.monitor.ondragmove);
          window.removeEventListener("pointerup", config.app.soundmeter.monitor.ondragend);
          window.removeEventListener("pointercancel", config.app.soundmeter.monitor.ondragend);
          /*  */
          const box = config.app.elements.monitorcard.getBoundingClientRect();
          config.storage.write("monitor-position", {"x": box.left, "y": box.top});
        },
        "apply": function () {
          const card = config.app.elements.monitorcard;
          const pos = config.storage.read("monitor-position");
          const size = config.storage.read("monitor-size");
          /*  */
          if (size && typeof size.width === "number" && typeof size.height === "number") {
            card.style.width = Math.min(Math.max(size.width, 160), window.innerWidth - 16) + "px";
            card.style.height = Math.min(Math.max(size.height, 120), window.innerHeight - 16) + "px";
          }
          /*  */
          if (pos && typeof pos.x === "number" && typeof pos.y === "number") {
            const width = card.offsetWidth || 160;
            const height = card.offsetHeight || 120;
            /*  */
            card.style.left = Math.min(Math.max(pos.x, 8), window.innerWidth - width - 8) + "px";
            card.style.top = Math.min(Math.max(pos.y, 8), window.innerHeight - height - 8) + "px";
            card.style.transform = "none";
          } else {
            card.style.left = "50%";
            card.style.top = "50%";
            card.style.transform = "translate(-50%, -50%)";
          }
        },
        "draw": function () {
          const canvas = config.app.elements.monitorcanvas;
          const context = canvas.getContext("2d");
          const card = config.app.elements.monitorcard;
          const state = config.app.soundmeter.monitor;
          /*  */
          const paint = function (samples, gain) {
            const width = canvas.clientWidth;
            const height = canvas.clientHeight;
            /*  */
            if (canvas.width !== width || canvas.height !== height) {
              canvas.width = width;
              canvas.height = height;
            }
            /*  */
            context.clearRect(0, 0, width, height);
            context.strokeStyle = "rgba(255, 255, 255, 0.12)";
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(0, height / 2);
            context.lineTo(width, height / 2);
            context.stroke();
            /*  */
            context.strokeStyle = "whitesmoke";
            context.lineWidth = 3;
            context.beginPath();
            for (let i = 0; i < samples.length; i++) {
              const x = (i / (samples.length - 1)) * width;
              const y = (height / 2) - (samples[i] * gain);
              if (i === 0) context.moveTo(x, y);
              else context.lineTo(x, y);
            }
            context.stroke();
          };
          const idle = function () {
            state.raf = null;
            paint(new Float32Array(config.app.analyser ? config.app.analyser.fftSize : 1024), (canvas.clientHeight / 2) * 0.92 / 0.25);
          };
          const loop = function () {
            if (!config.app.soundmeter.running || card.style.display === "none" || !config.app.analyser) {
              idle();
              return;
            }
            if (!card.offsetWidth) {
              state.raf = window.requestAnimationFrame(loop);
              return;
            }
            const samples = new Float32Array(config.app.analyser.fftSize);
            config.app.analyser.getFloatTimeDomainData(samples);
            /*  */
            let peak = 0;
            for (const value of samples) peak = Math.max(peak, Math.abs(value));
            const target = Math.max(peak, 0.02);
            state.scale = target > state.scale ? Math.min(target, state.scale * 1.6 + 0.005) : Math.max(target, state.scale * 0.98);
            /*  */
            if (!state.wave || state.wave.length !== samples.length) state.wave = new Float32Array(samples.length);
            for (let i = 0; i < samples.length; i++) state.wave[i] = state.wave[i] * 0.55 + samples[i] * 0.45;
            /*  */
            paint(state.wave, ((canvas.clientHeight / 2) * 0.92) / state.scale);
            state.raf = window.requestAnimationFrame(loop);
          };
          /*  */
          if (state.raf === null) {
            if (config.app.soundmeter.running && config.app.analyser && card.style.display !== "none") loop();
            else idle();
          }
        }
      },
      "api": {
        "audioworklet": {
          "instance": null,
          "ping": function (e) {
            if (e.data) {
              let rms = e.data.volume;
              config.app.elements.loader.style.display = "none";
              config.app.soundmeter.metrics(rms, true);
              config.app.soundmeter.update();
            }
          },
          "engine": async function (e) {
            const generation = config.app.soundmeter.generation;
            if (!config.app.soundmeter.running) {
              if (e) e.getTracks().forEach(function (track) {track.stop()});
              return;
            }
            /*  */
            if (e) {
              config.app.soundmeter.register(e, 1024, 0.8);
              /*  */
              try {
                await config.app.audiocontext.audioWorklet.addModule(chrome.runtime.getURL("/data/interface/resource/worklet.js"));
                /*  */
                if (!config.app.soundmeter.running || generation !== config.app.soundmeter.generation) {
                  e.getTracks().forEach(function (track) {track.stop()});
                  return;
                }
                /*  */
                config.app.soundmeter.api.audioworklet.instance = new AudioWorkletNode(config.app.audiocontext, "soundmeter");
                config.app.analyser.connect(config.app.soundmeter.api.audioworklet.instance);
                config.app.soundmeter.api.audioworklet.instance.connect(config.app.audiocontext.destination);
                config.app.soundmeter.api.audioworklet.instance.port.onmessage = config.app.soundmeter.api.audioworklet.ping;
                config.app.soundmeter.render();
              } catch (e) {
                if (!config.app.soundmeter.running || generation !== config.app.soundmeter.generation) return;
                config.app.engine.audioworklet = false;
                config.app.engine.scriptprocessor = true;
                config.app.elements.audioworklet.checked = false;
                config.app.elements.scriptprocessor.checked = true;
                /*  */
                config.app.elements.progress.textContent = "AudioWorklet engine failed to load! Switching to the ScriptProcessor engine...";
                window.setTimeout(function () {config.app.elements.reload.click()}, 1500);
              }
            } else {
              config.app.elements.progress.textContent = "An unexpected error occurred!";
            }
          }
        },
        "scriptprocessor": {
          "count": 0,
          "instance": null,
          "started": false,
          "ping": function () {
            let dataarray = new Uint8Array(config.app.analyser.frequencyBinCount);
            config.app.analyser.getByteFrequencyData(dataarray);
            /*  */
            let avg = dataarray.reduce((p, c) => p + c, 0) / dataarray.length;
            avg = avg < 1e6 ? avg : 1e6;
            avg = avg > 1 ? avg : 1;
            /*  */
            config.app.soundmeter.metrics(avg, config.app.soundmeter.api.scriptprocessor.started);
            if (config.app.soundmeter.api.scriptprocessor.started) config.app.elements.loader.style.display = "none";
            config.app.soundmeter.api.scriptprocessor.initialize();
          },
          "initialize": function () {
            if (config.app.soundmeter.api.scriptprocessor.started === false) {
              config.app.soundmeter.buffer[config.app.soundmeter.api.scriptprocessor.count++] = config.app.soundmeter.sound.db;
              /*  */
              if (config.app.soundmeter.api.scriptprocessor.count > 125) {
                config.app.soundmeter.api.scriptprocessor.started = true;
                config.app.soundmeter.api.scriptprocessor.count = 0;
                config.app.elements.loader.style.display = "none";
                config.app.soundmeter.render(); 
              } else {
                config.app.elements.progress.textContent = "Buffer (" + config.app.soundmeter.api.scriptprocessor.count +  "/125) loaded, please wait...";
              }
            }
          },
          "engine": function (e) {
            if (!config.app.soundmeter.running) {
              if (e) e.getTracks().forEach(function (track) {track.stop()});
              return;
            }
            /*  */
            if (e) {
              config.app.soundmeter.register(e, 1024, 0.3);
              /*  */
              config.app.soundmeter.api.scriptprocessor.instance = config.app.audiocontext.createScriptProcessor(2048, 1, 1);
              config.app.analyser.connect(config.app.soundmeter.api.scriptprocessor.instance);
              config.app.soundmeter.api.scriptprocessor.instance.connect(config.app.audiocontext.destination);
              config.app.soundmeter.api.scriptprocessor.instance.onaudioprocess = config.app.soundmeter.api.scriptprocessor.ping;
            } else {
              config.app.elements.progress.textContent = "An unexpected error occurred!";
            }
          }
        }
      }
    }
  }
};

config.port.connect();

window.addEventListener("load", config.load, false);
window.addEventListener("resize", config.resize.method, false);
