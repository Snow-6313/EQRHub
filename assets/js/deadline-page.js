(function() {
  var DEADLINE_FEATURES = [
    {
      category: "Aimbot",
      groups: [
        {
          name: "Silent Aim",
          features: [
            { name: "Enabled" },
            { name: "Visible Check" },
            { name: "Target Part", settings: ["head"] },
            { name: "Hit Chance", settings: ["100.0"] },
            { name: "Show FOV" },
            { name: "Field Of View", settings: ["105.0"] },
            { name: "Origin", settings: ["Center"] },
            { name: "Distance Check" },
            { name: "Maximum Distance", settings: ["2050.0"] },
            { name: "Magic Bullet" },
            { name: "Stud Amount", settings: ["7.0"] },
            { name: "Magic Ricochet" },
            { name: "Snap Line", settings: ["Bottom"] }
          ]
        },
        {
          name: "Aimbot",
          features: [
            { name: "Enabled" },
            { name: "Visible Check" },
            { name: "Target Part", settings: ["head"] },
            { name: "Distance Check" },
            { name: "Maximum Distance", settings: ["2050.0"] },
            { name: "Smoothing", settings: ["1.0"] },
            { name: "Dynamic FOV" },
            { name: "Show FOV" },
            { name: "Field Of View", settings: ["67.0"] },
            { name: "Origin", settings: ["Center"] }
          ]
        },
        {
          name: "Prediction",
          features: [
            { name: "Enabled" },
            { name: "Velocity Calculation", settings: ["Normal"] },
            { name: "Aim Point" }
          ]
        }
      ]
    },
    {
      category: "Range",
      groups: [
        {
          name: "Range Bot",
          features: [
            { name: "Enabled" },
            { name: "Per Bone Analysis" },
            { name: "Resolve Angles" },
            { name: "Distance Check" },
            { name: "Maximum Distance", settings: ["1500.0"] }
          ]
        }
      ]
    },
    {
      category: "Visuals",
      groups: [
        {
          name: "Player ESP",
          features: [
            { name: "Enabled" },
            { name: "Visible Check" },
            { name: "Names" },
            { name: "Boxes" },
            { name: "Skeletons" },
            { name: "Distance" },
            { name: "Equipped Item" },
            { name: "Health Text" },
            { name: "Health Bars" },
            { name: "Out Of View Arrows", settings: ["Radius: 171.0"] },
            { name: "Distance Check" },
            { name: "Maximum Distance", settings: ["3586.0"] }
          ]
        },
        {
          name: "Visuals Settings",
          features: [
            { name: "Font", settings: ["Plex"] },
            { name: "Highlight ESP Target" },
            { name: "Highlight Visible Players" },
            { name: "Dynamic ESP Transparency" },
            { name: "Update FPS", settings: ["Frame Rate: 40.0"] }
          ]
        },
        {
          name: "Chams",
          features: [
            { name: "Enabled" },
            { name: "Depth Mode", settings: ["AlwaysOnTop"] }
          ]
        },
        {
          name: "Tracers",
          features: [
            { name: "Enabled" },
            { name: "Tracer Color" }
          ]
        },
        {
          name: "Grenade ESP",
          features: [
            { name: "Enabled" },
            { name: "Grenade Names" },
            { name: "Grenade Image" },
            { name: "Grenade Distance" },
            { name: "Maximum Distance", settings: ["1500.0"] }
          ]
        },
        {
          name: "Grenade Trajectory",
          features: [
            { name: "Enabled" },
            { name: "Others" }
          ]
        },
        {
          name: "Camera",
          features: [
            { name: "Custom Camera FOV", settings: ["Field Of View: 90.0"] },
            { name: "Zoom", settings: ["Field Of View: 29.0"] },
            { name: "Aspect Ratio", settings: ["Width: 1.0", "Height: 1.0"] }
          ]
        },
        {
          name: "Effects",
          features: [
            { name: "Ambient" },
            { name: "Full Bright" },
            { name: "No Fog" },
            { name: "Custom Time", settings: ["Time: 12.0"] },
            { name: "Sky Box", settings: ["Neptune"] }
          ]
        },
        {
          name: "LocalPlayer",
          features: [
            { name: "Enabled" },
            { name: "Hide Textures" },
            { name: "Weapon Chams", settings: ["ForceField"] },
            { name: "Sleeve Chams", settings: ["ForceField"] },
            { name: "Glove Chams", settings: ["ForceField"] },
            { name: "Viewmodel Offset", settings: ["Roll: 0.0", "X: 0.0", "Y: 0.0"] }
          ]
        },
        {
          name: "Misc",
          features: [
            { name: "Join/Leave Logs" },
            { name: "Hit Logs" },
            { name: "Reload Bar" },
            { name: "Ragebot Status" },
            { name: "Local Health" },
            { name: "Ammo In Magazine", settings: ["Magazine"] }
          ]
        },
        {
          name: "Bullet Tracers",
          features: [
            { name: "Enabled" },
            { name: "Others" },
            { name: "Life Time", settings: ["0.2"] }
          ]
        },
        {
          name: "Crosshair",
          features: [
            { name: "Enabled" },
            { name: "Size", settings: ["10.0"] },
            { name: "Thickness", settings: ["2.0"] },
            { name: "Center Offset", settings: ["0.0"] },
            { name: "Spin", settings: ["Speed: -4.0"] },
            { name: "Magic Bullet Status" }
          ]
        }
      ]
    },
    {
      category: "Misc",
      groups: [
        {
          name: "Character",
          features: [
            { name: "Speed Hack", settings: ["Speed: 35.0"] },
            { name: "Jump Hack", settings: ["Jump Power: 100.0"] },
            { name: "Flight", settings: ["Speed: 15.0"] },
            { name: "Fly Bind Mode", settings: ["Toggle"] },
            { name: "Infinite Stamina" },
            { name: "No Slow" }
          ]
        },
        {
          name: "Kill Aura",
          features: [
            { name: "Enabled" }
          ]
        },
        {
          name: "Gravity",
          features: [
            { name: "Gravity Hack", settings: ["Gravity: 120.0"] },
            { name: "Kill Say" }
          ]
        },
        {
          name: "Combat",
          features: [
            { name: "Thick Bullets" },
            { name: "Wallbang" },
            { name: "Always Head" },
            { name: "Always Ricochet" },
            { name: "Auto Rack" },
            { name: "Long Melee", settings: ["15.0"] },
            { name: "Anti Fire" },
            { name: "Anti Adrenaline" },
            { name: "Instant Respawn" }
          ]
        },
        {
          name: "Sound",
          features: [
            { name: "Damage Sound", settings: ["8679627751"] },
            { name: "Headshot Sound", settings: ["5043539486"] },
            { name: "Bodyshot Sound", settings: ["6229978482"] }
          ]
        },
        {
          name: "Weapon Modification",
          features: [
            { name: "Weapon Spread", settings: ["0.0%"] },
            { name: "Weapon Recoil", settings: ["0.0%"] },
            { name: "Instant Bullet" },
            { name: "No Bullet Drop" },
            { name: "Force Registration" },
            { name: "No Restrictions" },
            { name: "No View Bobbing" },
            { name: "Infinite Breathe Stamina" },
            { name: "Force Auto Firemode" },
            { name: "Instant Equip" },
            { name: "Instant Firemode Switch" }
          ]
        },
        {
          name: "World Modification",
          features: [
            { name: "No Flash" },
            { name: "No Tinnitus" },
            { name: "No Muffle" },
            { name: "No Shake" },
            { name: "No Deafen" }
          ]
        }
      ]
    },
    {
      category: "Settings",
      groups: [
        {
          name: "Menu",
          features: [
            { name: "Open / Close", settings: ["RCTRL"] },
            { name: "Accent Color" },
            { name: "Watermark" },
            { name: "Show Keybinds" },
            { name: "Background", settings: ["Circles"] },
            { name: "Tile Size", settings: ["272.0"] }
          ]
        },
        {
          name: "Configs",
          features: [
            { name: "Config Name" },
            { name: "Create" },
            { name: "Configs" },
            { name: "Save" },
            { name: "Load" },
            { name: "Delete" },
            { name: "Set Autoload" },
            { name: "Disable Autoload" },
            { name: "Safe Mode" }
          ]
        },
        {
          name: "Discord",
          features: [
            { name: "Join Discord" },
            { name: "Copy Discord Invite" }
          ]
        },
        {
          name: "Credits",
          features: [
            { name: "Lead Dev", settings: ["2dsboy07#0001"] },
            { name: "Lead Dev", settings: ["bredhax90#0001"] }
          ]
        }
      ]
    }
  ];

  var state = {
    openFeatureKeys: {},
    controlValues: {}
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function parseSetting(entry) {
    var text = String(entry == null ? "" : entry).trim();
    var idx = text.indexOf(":");
    if (idx > 0) {
      return {
        label: text.slice(0, idx).trim(),
        value: text.slice(idx + 1).trim()
      };
    }
    return { label: "Value", value: text };
  }

  function parseNumber(value) {
    var raw = String(value == null ? "" : value).replace(/[^\d+-.]/g, "");
    var num = parseFloat(raw);
    return Number.isFinite(num) ? num : null;
  }

  function getControlKey(idPrefix, controlKind, idx) {
    return idPrefix + "|" + controlKind + "|" + idx;
  }

  function getStoredControlValue(idPrefix, controlKind, idx, fallbackValue) {
    var key = getControlKey(idPrefix, controlKind, idx);
    return Object.prototype.hasOwnProperty.call(state.controlValues, key)
      ? state.controlValues[key]
      : fallbackValue;
  }

  function inferFeatureType(feature) {
    var settings = Array.isArray(feature.settings) ? feature.settings : [];
    var name = String(feature && feature.name ? feature.name : "").toLowerCase();
    var sliderNamePattern = /(chance|fov|distance|amount|smoothing|radius|time|offset|size|thickness|speed|gravity|power|width|height|recoil|spread|frame rate|life time|melee)/;
    var actionPattern = /(create|save|load|delete|copy|join|set autoload|disable autoload)/;

    if (!settings.length) {
      if (actionPattern.test(name)) return { key: "action" };
      return { key: "switch" };
    }

    if (/sound/.test(name)) return { key: "input" };
    if (sliderNamePattern.test(name)) return { key: "slider" };
    if (settings.some(function(setting) { return parseNumber(parseSetting(setting).value) != null; })) return { key: "slider" };
    if (actionPattern.test(name)) return { key: "action" };
    if (/config name/.test(name)) return { key: "input" };

    return { key: "choice" };
  }

  function getSliderBounds(featureName, parsedSetting) {
    var key = (featureName + " " + parsedSetting.label).toLowerCase();
    if (/chance|recoil|spread/.test(key)) return { min: 0, max: 100, step: 0.1 };
    if (/distance|radius/.test(key)) return { min: 0, max: 4000, step: 1 };
    if (/fov/.test(key)) return { min: 0, max: 180, step: 0.1 };
    if (/time/.test(key)) return { min: 0, max: 24, step: 0.1 };
    if (/speed/.test(key)) return { min: -20, max: 200, step: 0.1 };
    if (/gravity/.test(key)) return { min: 0, max: 250, step: 0.1 };
    if (/width|height/.test(key)) return { min: 0.1, max: 4, step: 0.1 };
    if (/size|thickness|amount|smoothing|offset|power|melee|life/.test(key)) return { min: -10, max: 200, step: 0.1 };
    return { min: -100, max: 5000, step: 0.1 };
  }

  function getChoiceOptions(featureName, current) {
    var name = String(featureName || "").toLowerCase();
    var options;

    if (/target part/.test(name)) options = ["head", "torso", "left_arm_vis", "right_arm_vis"];
    else if (/origin/.test(name)) options = ["Mouse", "Center", "Barrel"];
    else if (/snap line/.test(name)) options = ["Mouse", "Center", "Barrel", "Bottom"];
    else if (/velocity calculation/.test(name)) options = ["Normal", "Accurate", "Fast"];
    else if (/font/.test(name)) options = ["Plex", "UI", "Monospace", "System"];
    else if (/depth mode/.test(name)) options = ["AlwaysOnTop", "Occluded", "Default"];
    else if (/sky box/.test(name)) options = ["Neptune", "Elegant Morning", "Redshift", "Pink Daylight", "Purple Nebula"];
    else if (/magazine/.test(name)) options = ["Magazine", "All"];
    else if (/bind mode/.test(name)) options = ["Toggle", "Hold"];
    else if (/background/.test(name)) options = ["Circles", "Ars", "Floral", "Flowers"];
    else if (/chams/.test(name)) options = ["ForceField", "Plastic", "Glass", "Neon"];
    else options = [current || "Default"];

    if (current && options.indexOf(current) === -1) options.unshift(current);
    return options;
  }

  function getFeaturePreview(feature, idPrefix) {
    var featureType = inferFeatureType(feature);
    var settings = Array.isArray(feature.settings) ? feature.settings : [];
    if (!settings.length) return "";

    var first = parseSetting(settings[0]);
    var defaultVal = first.value;

    if (featureType.key === "choice") return String(getStoredControlValue(idPrefix, "select", 0, defaultVal));
    if (featureType.key === "slider") return String(getStoredControlValue(idPrefix, "range", 0, defaultVal));
    if (featureType.key === "input") return String(getStoredControlValue(idPrefix, "input", 0, defaultVal));

    return "";
  }

  function renderFeatureControl(feature, idPrefix) {
    var featureType = inferFeatureType(feature);
    var featureName = String(feature && feature.name ? feature.name : "");
    var settings = Array.isArray(feature.settings) && feature.settings.length ? feature.settings : ["Off"];

    if (featureType.key === "switch") {
      var switchValue = !!getStoredControlValue(idPrefix, "toggle", 0, false);
      return '' +
        '<label class="control-toggle" for="' + idPrefix + '-toggle">' +
          '<input id="' + idPrefix + '-toggle" type="checkbox" class="control-toggle-input" data-id-prefix="' + idPrefix + '"' + (switchValue ? ' checked' : '') + ' />' +
          '<span class="control-toggle-track" aria-hidden="true"><span class="control-toggle-thumb"></span></span>' +
          '<span class="control-toggle-text">' + (switchValue ? "On" : "Off") + '</span>' +
        '</label>';
    }

    if (featureType.key === "action") {
      return '<button type="button" class="control-action-btn">Run</button>';
    }

    if (featureType.key === "slider") {
      return settings.map(function(setting, idx) {
        var parsed = parseSetting(setting);
        var num = parseNumber(parsed.value);
        var value = num == null ? 0 : num;
        value = getStoredControlValue(idPrefix, "range", idx, value);
        var bounds = getSliderBounds(featureName, parsed);
        return '' +
          '<div class="control-range-row">' +
            '<span class="control-range-label">' + escapeHtml(parsed.label) + '</span>' +
            '<div class="control-range-wrap">' +
              '<input type="range" id="' + idPrefix + '-range-' + idx + '" class="control-range" data-id-prefix="' + idPrefix + '" data-control-idx="' + idx + '" min="' + bounds.min + '" max="' + bounds.max + '" step="' + bounds.step + '" value="' + value + '" />' +
              '<span class="control-range-value">' + escapeHtml(String(value)) + '</span>' +
            '</div>' +
          '</div>';
      }).join("");
    }

    if (featureType.key === "input") {
      return settings.map(function(setting, idx) {
        var parsed = parseSetting(setting);
        var inputValue = getStoredControlValue(idPrefix, "input", idx, parsed.value);
        return '' +
          '<label class="control-input-row" for="' + idPrefix + '-input-' + idx + '">' +
            '<span class="control-input-label">' + escapeHtml(parsed.label) + '</span>' +
            '<input id="' + idPrefix + '-input-' + idx + '" class="control-input" data-id-prefix="' + idPrefix + '" data-control-idx="' + idx + '" type="text" value="' + escapeHtml(inputValue) + '" />' +
          '</label>';
      }).join("");
    }

    return settings.map(function(setting, idx) {
      var parsed = parseSetting(setting);
      var selectedValue = getStoredControlValue(idPrefix, "select", idx, parsed.value);
      var options = getChoiceOptions(featureName + " " + parsed.label, selectedValue);
      var optionsHtml = options.map(function(option) {
        var selected = option === selectedValue ? ' selected' : '';
        return '<option value="' + escapeHtml(option) + '"' + selected + '>' + escapeHtml(option) + '</option>';
      }).join("");

      return '' +
        '<label class="control-select-row" for="' + idPrefix + '-select-' + idx + '">' +
          '<span class="control-select-label">' + escapeHtml(parsed.label) + '</span>' +
          '<select id="' + idPrefix + '-select-' + idx + '" class="control-select" data-id-prefix="' + idPrefix + '" data-control-idx="' + idx + '">' + optionsHtml + '</select>' +
        '</label>';
    }).join("");
  }

  function renderFeatures() {
    var root = byId("deadlineFeatureList");
    if (!root) return;

    var html = DEADLINE_FEATURES.map(function(categoryBlock, categoryIndex) {
      var groupsHtml = categoryBlock.groups.map(function(group, groupIndex) {
        var featuresHtml = group.features.map(function(feature, featureIndex) {
          var idPrefix = "feat-" + categoryIndex + "-" + groupIndex + "-" + featureIndex;
          var settingsCount = Array.isArray(feature.settings) ? feature.settings.length : 0;
          var isExpandable = settingsCount > 0;
          var featureKey = "Deadline|" + categoryIndex + "|" + groupIndex + "|" + featureIndex;
          var isOpen = !!state.openFeatureKeys[featureKey];
          var controlHtml = renderFeatureControl(feature, idPrefix);
          var optionsLabel = settingsCount === 1 ? "1 option" : (settingsCount + " options");
          var previewValue = getFeaturePreview(feature, idPrefix);

          if (isExpandable) {
            return '' +
              '<li class="deadline-feature-item">' +
                '<button type="button" class="deadline-feature-head" data-expandable="true" data-feature-key="' + escapeHtml(featureKey) + '" aria-expanded="' + (isOpen ? "true" : "false") + '">' +
                  '<span class="deadline-feature-left">' +
                    '<span class="deadline-feature-dot" aria-hidden="true"></span>' +
                    '<span class="deadline-feature-name">' + escapeHtml(feature.name) + '</span>' +
                  '</span>' +
                  '<span class="deadline-feature-meta">' +
                    (previewValue ? ('<span class="deadline-feature-preview">' + escapeHtml(previewValue) + '</span>') : '') +
                    '<span class="deadline-options-pill">' + optionsLabel + '</span>' +
                    '<span class="deadline-chevron" aria-hidden="true"></span>' +
                  '</span>' +
                '</button>' +
                '<div class="deadline-feature-panel"' + (isOpen ? "" : ' hidden="hidden"') + '>' +
                  '<div class="deadline-feature-control">' + controlHtml + '</div>' +
                '</div>' +
              '</li>';
          }

          return '' +
            '<li class="deadline-feature-item">' +
              '<div class="deadline-feature-head is-static">' +
                '<span class="deadline-feature-left">' +
                  '<span class="deadline-feature-dot" aria-hidden="true"></span>' +
                  '<span class="deadline-feature-name">' + escapeHtml(feature.name) + '</span>' +
                '</span>' +
                '<span class="deadline-inline-control">' + controlHtml + '</span>' +
              '</div>' +
            '</li>';
        }).join("");

        return '' +
          '<article class="deadline-group">' +
            '<h4>' + escapeHtml(group.name) + '</h4>' +
            '<ul class="deadline-feature-items">' + featuresHtml + '</ul>' +
          '</article>';
      }).join("");

      return '' +
        '<section class="deadline-category">' +
          '<h3>' + escapeHtml(categoryBlock.category) + '</h3>' +
          '<div class="deadline-group-grid">' + groupsHtml + '</div>' +
        '</section>';
    }).join("");

    root.innerHTML = html;
  }

  function wireControls() {
    document.addEventListener("click", function(event) {
      var head = event.target.closest(".deadline-feature-head[data-expandable='true']");
      if (!head) return;

      var key = head.getAttribute("data-feature-key") || "";
      if (!key) return;

      state.openFeatureKeys[key] = !state.openFeatureKeys[key];
      renderFeatures();
    });

    document.addEventListener("input", function(event) {
      if (event.target.classList.contains("control-range")) {
        var rangePrefix = event.target.getAttribute("data-id-prefix") || "";
        var rangeIdx = parseInt(event.target.getAttribute("data-control-idx") || "0", 10);
        var valueNode = event.target.parentElement && event.target.parentElement.querySelector(".control-range-value");
        if (valueNode) valueNode.textContent = event.target.value;
        state.controlValues[getControlKey(rangePrefix, "range", rangeIdx)] = event.target.value;
      }

      if (event.target.classList.contains("control-toggle-input")) {
        var togglePrefix = event.target.getAttribute("data-id-prefix") || "";
        var textNode = event.target.parentElement && event.target.parentElement.querySelector(".control-toggle-text");
        if (textNode) textNode.textContent = event.target.checked ? "On" : "Off";
        state.controlValues[getControlKey(togglePrefix, "toggle", 0)] = !!event.target.checked;
      }

      if (event.target.classList.contains("control-input")) {
        var inputPrefix = event.target.getAttribute("data-id-prefix") || "";
        var inputIdx = parseInt(event.target.getAttribute("data-control-idx") || "0", 10);
        state.controlValues[getControlKey(inputPrefix, "input", inputIdx)] = event.target.value;
      }
    });

    document.addEventListener("change", function(event) {
      if (event.target.classList.contains("control-select")) {
        var selectPrefix = event.target.getAttribute("data-id-prefix") || "";
        var selectIdx = parseInt(event.target.getAttribute("data-control-idx") || "0", 10);
        state.controlValues[getControlKey(selectPrefix, "select", selectIdx)] = event.target.value;
        renderFeatures();
      }
    });
  }

  wireControls();
  renderFeatures();
})();
