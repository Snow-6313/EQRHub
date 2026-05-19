(function() {
  // Majority of this page behavior is driven by this editable array.
  var GAMES = [
    { name: "Apocalypse Rising 2", maybe: false, placeId: 863266079, imageUrl: "", genre: "Survival" },
    { name: "Blackhawk Rescue Mission 5", maybe: false, placeId: 2916899287, imageUrl: "", genre: "Military FPS" },
    { name: "Fallen Survival", maybe: false, placeId: 10228136016, imageUrl: "", genre: "Survival" },
    { name: "Phantom Forces", maybe: false, placeId: 292439477, imageUrl: "", genre: "FPS" },
    { name: "Deadline", maybe: false, placeId: 12144402492, imageUrl: "", genre: "FPS" }
  ];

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

  var GAME_FEATURES = {
    Deadline: DEADLINE_FEATURES
  };

  var GAME_DETAIL_PAGES = {
    Deadline: "games/deadline.html"
  };

  var state = {
    query: "",
    iconByPlaceId: {},
    imageFailed: {},
    expandedGameName: "",
    openFeatureKeys: {},
    controlValues: {}
  };

  function getControlKey(idPrefix, controlKind, idx) {
    return idPrefix + "|" + controlKind + "|" + idx;
  }

  function getStoredControlValue(idPrefix, controlKind, idx, fallbackValue) {
    var key = getControlKey(idPrefix, controlKind, idx);
    return Object.prototype.hasOwnProperty.call(state.controlValues, key)
      ? state.controlValues[key]
      : fallbackValue;
  }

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

  function getImageSrc(game) {
    if (game.placeId && state.iconByPlaceId[game.placeId]) {
      return state.iconByPlaceId[game.placeId];
    }
    if (game.imageUrl) {
      return game.imageUrl;
    }
    return "";
  }

  function getVisibleGames() {
    var query = state.query.trim().toLowerCase();
    var games = GAMES.filter(function(game) {
      if (!query) return true;
      return game.name.toLowerCase().indexOf(query) >= 0;
    });

    return games;
  }

  function hasFeatureList(gameName) {
    return !!GAME_DETAIL_PAGES[gameName];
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

  function inferFeatureType(feature) {
    var settings = Array.isArray(feature.settings) ? feature.settings : [];
    var name = String(feature && feature.name ? feature.name : "").toLowerCase();
    var sliderNamePattern = /(chance|fov|distance|amount|smoothing|radius|time|offset|size|thickness|speed|gravity|power|width|height|recoil|spread|frame rate|life time|melee)/;
    var actionPattern = /(create|save|load|delete|copy|join|set autoload|disable autoload)/;

    if (!settings.length) {
      if (actionPattern.test(name)) {
        return { key: "action" };
      }
      return { key: "switch" };
    }

    if (/sound/.test(name)) {
      return { key: "input" };
    }

    if (sliderNamePattern.test(name)) {
      return { key: "slider" };
    }

    if (settings.some(function(setting) { return parseNumber(parseSetting(setting).value) != null; })) {
      return { key: "slider" };
    }

    if (actionPattern.test(name)) {
      return { key: "action" };
    }

    if (/config name/.test(name)) {
      return { key: "input" };
    }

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
    else if (/font/.test(name)) options = ["Plex", "JetBrains Mono", "Consolas"];
    else if (/depth mode/.test(name)) options = ["AlwaysOnTop", "Occluded", "Default"];
    else if (/sky box/.test(name)) options = ["Neptune", "Default", "Night"];
    else if (/magazine/.test(name)) options = ["Magazine", "Reserve", "Off"];
    else if (/bind mode/.test(name)) options = ["Toggle", "Hold"];
    else if (/background/.test(name)) options = ["Circles", "Noise", "Grid", "Off"];
    else options = [current || "Default"];

    if (current && options.indexOf(current) === -1) {
      options.unshift(current);
    }

    return options;
  }

  function getFeaturePreview(feature, idPrefix) {
    var featureType = inferFeatureType(feature);
    var settings = Array.isArray(feature.settings) ? feature.settings : [];
    if (!settings.length) return "";

    var first = parseSetting(settings[0]);
    var defaultVal = first.value;

    if (featureType.key === "choice") {
      return String(getStoredControlValue(idPrefix, "select", 0, defaultVal));
    }
    if (featureType.key === "slider") {
      return String(getStoredControlValue(idPrefix, "range", 0, defaultVal));
    }
    if (featureType.key === "input") {
      return String(getStoredControlValue(idPrefix, "input", 0, defaultVal));
    }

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

  function renderGrid() {
    var games = getVisibleGames();
    var html = games.map(function(game, index) {
      var imageSrc = getImageSrc(game);
      var failed = !!state.imageFailed[game.name];
      var playHref = game.placeId
        ? ("https://www.roblox.com/games/" + encodeURIComponent(game.placeId))
        : ("https://www.roblox.com/discover/?Keyword=" + encodeURIComponent(game.name));
      var errorClass = failed ? " has-error" : "";
      var hasDetails = hasFeatureList(game.name);
      var detailPage = GAME_DETAIL_PAGES[game.name] || "";
      var featureButtonHtml = hasDetails
        ? ('<a class="game-card-features-btn" href="' + escapeHtml(detailPage) + '">Open Features</a>')
        : "";

      return '' +
        '<article class="game-card' + errorClass + '">' +
          '<a href="' + playHref + '" target="_blank" rel="noopener" class="game-card-media-link" style="display:contents" aria-label="Play ' + escapeHtml(game.name) + ' on Roblox">' +
            '<div class="game-card-media">' +
              '<img class="game-card-image" data-game-name="' + escapeHtml(game.name) + '" src="' + escapeHtml(imageSrc) + '" alt="' + escapeHtml(game.name) + ' cover" loading="lazy" />' +
              '<span class="game-card-fallback" aria-hidden="true">' + escapeHtml((game.name || "?").charAt(0).toUpperCase()) + '</span>' +
              '<div class="game-card-img-overlay"></div>' +
              '<div class="game-card-check" aria-hidden="true">' +
                '<svg viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">' +
                  '<circle cx="26" cy="26" r="26" fill="rgba(34,197,94,0.88)"/>' +
                  '<polyline points="14,27 22,35 38,18" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
                '</svg>' +
              '</div>' +
            '</div>' +
          '</a>' +
          '<div class="game-card-body">' +
            '<h3>' + escapeHtml(game.name) + '</h3>' +
            '<div class="game-card-support-wrap">' +
              '<span class="game-card-support-label">Fully Supported</span>' +
              '<div class="game-card-bar-track"><div class="game-card-bar-fill"></div></div>' +
            '</div>' +
            '<span class="game-card-avail">Available</span>' +
            featureButtonHtml +
          '</div>' +
        '</article>';
    }).join("");

    byId("gamesGrid").innerHTML = html;
    byId("gamesResultsLabel").textContent = "Showing " + games.length + " of " + GAMES.length + " games";

    Array.prototype.forEach.call(document.querySelectorAll(".game-card-image"), function(img) {
      img.addEventListener("error", function() {
        var gameName = img.getAttribute("data-game-name") || "";
        state.imageFailed[gameName] = true;
        var card = img.closest(".game-card");
        if (card) card.classList.add("has-error");
      });
    });

    if (state.expandedGameName) {
      var stillVisible = games.some(function(game) { return game.name === state.expandedGameName; });
      if (!stillVisible) {
        state.expandedGameName = "";
      }
    }

  }

  function updateCounts() {
    byId("gamesSupportedChip").textContent = GAMES.length + " Games Listed";
  }

  function renderGameFeatures() {
    var panel = byId("gameFeaturePanel");
    var title = byId("gameFeaturesTitle");
    var root = byId("deadlineFeatureList");
    var gameName = state.expandedGameName;

    if (!panel || !title || !root) return;

    if (!gameName || !GAME_FEATURES[gameName]) {
      panel.hidden = true;
      root.innerHTML = "";
      return;
    }

    panel.hidden = false;
    title.textContent = gameName + " Feature List";

    var blocks = GAME_FEATURES[gameName];

    var html = blocks.map(function(categoryBlock, categoryIndex) {
      var groupsHtml = categoryBlock.groups.map(function(group, groupIndex) {
        var featuresHtml = group.features.map(function(feature, featureIndex) {
          var idPrefix = "feat-" + categoryIndex + "-" + groupIndex + "-" + featureIndex;
          var settingsCount = Array.isArray(feature.settings) ? feature.settings.length : 0;
          var isExpandable = settingsCount > 0;
          var featureType = inferFeatureType(feature);
          var featureKey = gameName + "|" + categoryIndex + "|" + groupIndex + "|" + featureIndex;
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
    var search = byId("gamesSearch");

    search.addEventListener("input", function() {
      state.query = search.value || "";
      renderGrid();
    });

    document.addEventListener("click", function(event) {
      var head = event.target.closest(".deadline-feature-head[data-expandable='true']");
      if (!head) return;

      var key = head.getAttribute("data-feature-key") || "";
      if (!key) return;

      state.openFeatureKeys[key] = !state.openFeatureKeys[key];
      renderGameFeatures();
    });

    document.addEventListener("input", function(event) {
      if (event.target.classList.contains("control-range")) {
        var rangePrefix = event.target.getAttribute("data-id-prefix") || "";
        var rangeIdx = parseInt(event.target.getAttribute("data-control-idx") || "0", 10);
        var valueNode = event.target.parentElement && event.target.parentElement.querySelector(".control-range-value");
        if (valueNode) {
          valueNode.textContent = event.target.value;
        }
        state.controlValues[getControlKey(rangePrefix, "range", rangeIdx)] = event.target.value;
      }

      if (event.target.classList.contains("control-toggle-input")) {
        var togglePrefix = event.target.getAttribute("data-id-prefix") || "";
        var textNode = event.target.parentElement && event.target.parentElement.querySelector(".control-toggle-text");
        if (textNode) {
          textNode.textContent = event.target.checked ? "On" : "Off";
        }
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
        renderGameFeatures();
      }
    });
  }

  function loadIcons() {
    var placeIds = GAMES.filter(function(game) { return !!game.placeId; })
      .map(function(game) { return game.placeId; })
      .join(",");

    if (!placeIds) {
      return Promise.resolve();
    }

    var url = "https://thumbnails.roproxy.com/v1/places/gameicons?placeIds=" + placeIds + "&size=512x512&format=Png&isCircular=false";

    return fetch(url, {
      headers: { Accept: "application/json" }
    }).then(function(res) {
      if (!res.ok) throw new Error("Could not load game icons");
      return res.json();
    }).then(function(json) {
      var rows = json && Array.isArray(json.data) ? json.data : [];
      rows.forEach(function(row) {
        if (row && row.targetId && row.imageUrl) {
          state.iconByPlaceId[row.targetId] = row.imageUrl;
        }
      });
    }).catch(function() {
      // Keep custom image URLs if Roblox icon API is unavailable.
    });
  }

  loadIcons().then(function() {
    updateCounts();
    wireControls();
    renderGrid();
  });
})();
