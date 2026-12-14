(() => {
  "use strict";

  function observeAssignment(object, key, onValue) {
    const property = Object.getOwnPropertyDescriptor(object, key);
    if (property && (!property.configurable || !property.writable)) {
      if ("value" in property) {
        onValue(property.value);
      }
      return;
    }

    let value = property?.value;
    if (Reflect.defineProperty(object, key, {
      configurable: true,
      enumerable: property?.enumerable ?? true,
      get: () => value,
      set(nextValue) {
        value = nextValue;
        onValue(nextValue);
      },
    })) {
      onValue(value);
    }
  }

  function disableAudioAds(config) {
    if (!config || typeof config !== "object") {
      return;
    }

    const enabled = Object.getOwnPropertyDescriptor(config, "enabled");
    if (enabled && "value" in enabled) {
      Reflect.defineProperty(config, "enabled", { value: false });
    }
  }

  observeAssignment(window, "vk", (vk) => {
    if (vk && typeof vk === "object") {
      observeAssignment(vk, "audioAdsConfig", disableAudioAds);
    }
  });
})();
