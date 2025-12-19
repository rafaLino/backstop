const APP_HOST = process.env.APP_HOST || 'http://localhost:80'
module.exports = {
  id: "backstop_default",
  viewports: [
    {
      label: "mobile",
      width: 390,
      height: 840
    },
    {
      label: "laptop",
      width: 1366,
      height: 768
    },
    {
      label: "desktop",
      width: 1920,
      height: 1080
    }
  ],
  onBeforeScript: "puppet/onBefore.js",
  onReadyScript: "puppet/onReady.js",
  scenarios: [
    {
      label: "Planner",
      url: `${APP_HOST}/`,
      referenceUrl: "",
      readyEvent: "",
      readySelector: "",
      delay: 800,
      hideSelectors: [],
      removeSelectors: [],
      hoverSelector: "",
      clickSelector: "",
      postInteractionWait: 0,
      selectors: [],
      selectorExpansion: true,
      expect: 0,
      misMatchThreshold: 0.1,
      requireSameDimensions: true
    },
    {
      label: "Settings",
      url: `${APP_HOST}/settings`,
      referenceUrl: "",
      readyEvent: "",
      readySelector: "",
      delay: 800,
      hideSelectors: [],
      removeSelectors: [],
      hoverSelector: "",
      clickSelector: "",
      postInteractionWait: 0,
      selectors: [],
      selectorExpansion: true,
      expect: 0,
      misMatchThreshold: 0.1,
      requireSameDimensions: true
    },
    {
      label: "Analytics",
      url: `${APP_HOST}/analytics`,
      referenceUrl: "",
      readyEvent: "",
      readySelector: "",
      delay: 800,
      hideSelectors: [],
      removeSelectors: [],
      hoverSelector: "",
      clickSelector: "",
      postInteractionWait: 0,
      selectors: [],
      selectorExpansion: true,
      expect: 0,
      misMatchThreshold: 0.1,
      requireSameDimensions: true
    }
  ],
  paths: {
    bitmaps_reference: "backstop_data/bitmaps_reference",
    bitmaps_test: "backstop_data/bitmaps_test",
    engine_scripts: "backstop_data/engine_scripts",
    html_report: "backstop_data/html_report",
    ci_report: "backstop_data/ci_report"
  },
  report: [
    "browser"
  ],
  engine: "puppeteer",
  engineOptions: {
    executablePath: "/usr/bin/chromium-browser",
    args: [
      "--no-sandbox"
    ]
  },
  asyncCaptureLimit: 5,
  asyncCompareLimit: 50,
  debug: false,
  debugWindow: false
}
