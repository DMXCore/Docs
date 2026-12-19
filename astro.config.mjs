// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightUtils from '@lorenzo_lewis/starlight-utils';

export default defineConfig({
  site: 'https://docs.dmxcore.com',
  redirects: {
    '/dmx-core-100/cues/': '/dmx-core-100/playback/cues/',
    '/dmx-core-100/presets/': '/dmx-core-100/playback/presets/',
    '/dmx-core-100/recording/': '/dmx-core-100/playback/recording/',
    '/dmx-core-100/schedules/': '/dmx-core-100/scheduling-automation/schedules/',
    '/dmx-core-100/patterns/': '/dmx-core-100/lighting/effects/',
    '/dmx-core-100/utilities/': '/dmx-core-100/configuration/utilities/',
    '/dmx-core-100/integrations/satellites/': '/dmx-core-100/control-surfaces/',
    '/dmx-core-100/screenshots/': '/dmx-core-100/',
    '/dmx-core-100/screenshots/presets/': '/dmx-core-100/playback/presets/',
    '/dmx-core-100/screenshots/presets/configuration/': '/dmx-core-100/playback/presets/',
    '/dmx-core-100/screenshots/cues/': '/dmx-core-100/playback/cues/',
    '/dmx-core-100/screenshots/cues/configuration-recording/': '/dmx-core-100/playback/recording/',
    '/dmx-core-100/screenshots/light-fixtures/': '/dmx-core-100/lighting/fixture-setup/',
    '/dmx-core-100/screenshots/light-fixtures/configuration/': '/dmx-core-100/lighting/fixture-setup/',
    '/dmx-core-100/screenshots/custom-menu/': '/dmx-core-100/scheduling-automation/custom-menus/',
    '/dmx-core-100/screenshots/external-control/': '/dmx-core-100/external-control/',
    '/dmx-core-100/screenshots/admin-features/': '/dmx-core-100/configuration/admin-mode/',
    '/dmx-core-100/screenshots/q-sys-remote-control/': '/dmx-core-100/external-control/',
    '/dmx-core-100/screenshots/web-ui/': '/dmx-core-100/getting-started/web-ui-dashboard/',
  },
  integrations: [
    starlight({
      title: 'DMX Core',
      favicon: '/favicon.svg',
      logo: {
        light: './src/assets/logo.png',
        dark: './src/assets/logo.png',
        replacesTitle: true,
      },
      social: {
        github: 'https://github.com/DMXCore/DmxCore100',
      },
      plugins: [
        starlightUtils({
          multiSidebar: {
            switcherStyle: 'hidden',
          },
        }),
      ],
      customCss: ['./src/styles/custom.css'],
      components: {
        // Adds og:image and twitter:image (src/components/Head.astro).
        Head: './src/components/Head.astro',
        // Adds the docs copilot widget (src/components/HelpWidget.astro).
        Footer: './src/components/Footer.astro',
      },
      head: [
        { tag: 'link', attrs: { rel: 'icon', href: '/favicon.ico', sizes: '32x32' } },
        {
          tag: 'script',
          content: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-W7MVJVZS');`,
        },
        {
          tag: 'noscript',
          content: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-W7MVJVZS" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
        },
      ],
      sidebar: [
        {
          label: 'DMX Core 100',
          items: [
            { label: 'Overview', slug: 'dmx-core-100' },
            {
              label: 'Main',
              items: [
                { label: 'Features', slug: 'dmx-core-100/main/features' },
                { label: 'Applications', slug: 'dmx-core-100/main/applications' },
                { label: 'FAQ', slug: 'dmx-core-100/main/faq' },
                { label: 'Specifications', slug: 'dmx-core-100/main/specifications' },
                { label: 'Warranty', slug: 'dmx-core-100/main/warranty' },
              ],
            },
            {
              label: 'Getting Started',
              items: [
                { label: 'Overview', slug: 'dmx-core-100/getting-started' },
                { label: 'Quick Start', slug: 'dmx-core-100/getting-started/quick-start' },
                { label: 'Installation', slug: 'dmx-core-100/getting-started/installation' },
                { label: 'Connectors and Pinouts', slug: 'dmx-core-100/getting-started/connectors' },
                { label: 'Connecting to the Web UI', slug: 'dmx-core-100/getting-started/connecting-to-the-web-ui' },
                { label: 'Home Screen', slug: 'dmx-core-100/getting-started/home-screen' },
                { label: 'Main Menu', slug: 'dmx-core-100/getting-started/main-menu' },
                { label: 'Web UI Dashboard', slug: 'dmx-core-100/getting-started/web-ui-dashboard' },
              ],
            },
            {
              label: 'Basics',
              items: [
                { label: 'Overview', slug: 'dmx-core-100/basics' },
                { label: 'Navigation', slug: 'dmx-core-100/basics/navigation' },
                { label: 'Numeric Input', slug: 'dmx-core-100/basics/numeric-input' },
                { label: 'Text Edit', slug: 'dmx-core-100/basics/text-edit' },
                { label: 'Blackout and Stop', slug: 'dmx-core-100/basics/blackout-and-stop' },
              ],
            },
            {
              label: 'Lighting',
              items: [
                { label: 'Overview', slug: 'dmx-core-100/lighting' },
                { label: 'Fixture Setup', slug: 'dmx-core-100/lighting/fixture-setup' },
                { label: 'Fixture Profile Editor', slug: 'dmx-core-100/lighting/fixture-profile-editor' },
                { label: 'AI-Generated Fixture Profiles', slug: 'dmx-core-100/lighting/ai-fixture-profiles' },
                { label: 'Avolites Fixture Profiles', slug: 'dmx-core-100/lighting/avolites-fixture-profiles' },
                { label: 'Fixture Control', slug: 'dmx-core-100/lighting/fixture-control' },
                { label: 'Faders', slug: 'dmx-core-100/lighting/faders' },
                { label: 'Scenes', slug: 'dmx-core-100/lighting/scene-panel' },
                { label: 'Visualizer', slug: 'dmx-core-100/lighting/visualizer' },
                { label: 'Zones', slug: 'dmx-core-100/lighting/zones' },
                { label: 'Effects', slug: 'dmx-core-100/lighting/effects' },
                { label: 'Color Palettes', slug: 'dmx-core-100/lighting/color-palettes' },
                { label: 'Tempo & Audio Sync', slug: 'dmx-core-100/lighting/tempo' },
                { label: 'Music Mode', slug: 'dmx-core-100/lighting/music-mode' },
                { label: 'Music Shows', slug: 'dmx-core-100/lighting/music-shows' },
                { label: 'Passthrough', slug: 'dmx-core-100/lighting/passthrough' },
                { label: 'Stream Routing', slug: 'dmx-core-100/lighting/stream-routing' },
              ],
            },
            {
              label: 'Playback',
              items: [
                { label: 'Cues', slug: 'dmx-core-100/playback/cues' },
                { label: 'Presets', slug: 'dmx-core-100/playback/presets' },
                { label: 'Sounds', slug: 'dmx-core-100/playback/sounds' },
                { label: 'Timelines', slug: 'dmx-core-100/playback/timelines' },
                { label: 'Timecode Chase', slug: 'dmx-core-100/playback/timecode-chase' },
                { label: 'Hold Milestones', slug: 'dmx-core-100/playback/hold-milestones' },
                { label: 'Recording', slug: 'dmx-core-100/playback/recording' },
                { label: 'Layers & Priority', slug: 'dmx-core-100/playback/layers-and-priority' },
                { label: 'Channel Rules', slug: 'dmx-core-100/playback/channel-rules' },
              ],
            },
            {
              label: 'Scheduling & Automation',
              items: [
                { label: 'Schedules', slug: 'dmx-core-100/scheduling-automation/schedules' },
                { label: 'Input Triggers', slug: 'dmx-core-100/scheduling-automation/input-triggers' },
                { label: 'Output Events', slug: 'dmx-core-100/scheduling-automation/output-events' },
                { label: 'Scripting', slug: 'dmx-core-100/scheduling-automation/scripting' },
                { label: 'Scripting API', slug: 'dmx-core-100/scheduling-automation/scripting-api' },
                { label: 'Custom Menus', slug: 'dmx-core-100/scheduling-automation/custom-menus' },
                { label: 'Custom Panels', slug: 'dmx-core-100/scheduling-automation/custom-panels' },
                { label: 'Favorites', slug: 'dmx-core-100/scheduling-automation/favorites' },
              ],
            },
            {
              label: 'Control Surfaces',
              items: [
                { label: 'Overview', slug: 'dmx-core-100/control-surfaces' },
                { label: 'Supported Devices', slug: 'dmx-core-100/control-surfaces/supported-devices' },
                { label: 'Configuring a Surface', slug: 'dmx-core-100/control-surfaces/configuring' },
                { label: 'Surface Operator', slug: 'dmx-core-100/control-surfaces/surface-operator' },
              ],
            },
            {
              label: 'Integrations',
              items: [
                { label: 'Overview', slug: 'dmx-core-100/integrations' },
                { label: 'OSC – Open Sound Control', slug: 'dmx-core-100/integrations/osc-open-sound-control' },
                { label: 'MQTT', slug: 'dmx-core-100/integrations/mqtt' },
                { label: 'MCP Server', slug: 'dmx-core-100/integrations/mcp-server' },
                { label: 'Integration API', slug: 'dmx-core-100/integrations/integration-api' },
                { label: 'Status API', slug: 'dmx-core-100/integrations/status-api' },
                { label: 'Home Assistant', slug: 'dmx-core-100/integrations/home-assistant' },
                { label: 'Control Values', slug: 'dmx-core-100/integrations/control-values' },
                { label: 'Q-SYS & Symetrix', slug: 'dmx-core-100/external-control' },
                { label: 'Lightjams Recorder Import', slug: 'dmx-core-100/integrations/lightjams' },
                { label: 'xLights Sequence Import (FSEQ)', slug: 'dmx-core-100/integrations/xlights-fseq' },
                { label: 'Plugins', slug: 'dmx-core-100/integrations/plugins' },
                { label: 'Symetrix DSP Plugin', slug: 'dmx-core-100/integrations/symetrix' },
                { label: 'QSys DSP Plugin', slug: 'dmx-core-100/integrations/qsys' },
                { label: 'Shelly Plugin', slug: 'dmx-core-100/integrations/shelly' },
                { label: 'LIFX Plugin', slug: 'dmx-core-100/integrations/lifx' },
                { label: 'WiZ Plugin', slug: 'dmx-core-100/integrations/wiz' },
                { label: 'Govee Plugin', slug: 'dmx-core-100/integrations/govee' },
                { label: 'Building & Publishing Plugins', slug: 'dmx-core-100/integrations/publishing-plugins' },
                { label: 'Advatek Lighting', slug: 'dmx-core-100/integrations/advatek-lighting' },
                { label: 'Cloud Tunnel', slug: 'dmx-core-100/integrations/cloud-tunnel' },
                { label: 'Internet Passthrough', slug: 'dmx-core-100/integrations/internet-passthrough' },
                { label: 'Linked Units', slug: 'dmx-core-100/integrations/linked-units' },
              ],
            },
            {
              label: 'Configuration',
              items: [
                { label: 'Overview', slug: 'dmx-core-100/configuration' },
                { label: 'Admin Mode', slug: 'dmx-core-100/configuration/admin-mode' },
                { label: 'Settings', slug: 'dmx-core-100/configuration/settings' },
                { label: 'Software Updates', slug: 'dmx-core-100/configuration/software-updates' },
                { label: 'Output Config', slug: 'dmx-core-100/configuration/output-config' },
                { label: 'Output Monitor', slug: 'dmx-core-100/configuration/output-monitor' },
                { label: 'Channel Tester', slug: 'dmx-core-100/configuration/channel-tester' },
                { label: 'Device Monitor', slug: 'dmx-core-100/configuration/device-monitor' },
                { label: 'Users & Roles', slug: 'dmx-core-100/configuration/users-and-roles' },
                { label: 'Backup & Restore', slug: 'dmx-core-100/configuration/backup-and-restore' },
                { label: 'Utilities', slug: 'dmx-core-100/configuration/utilities' },
                { label: 'Audit Log', slug: 'dmx-core-100/configuration/audit-log' },
              ],
            },
            { label: 'Remote Management', slug: 'dmx-core-100/remote-management' },
            {
              label: 'Desktop Software',
              items: [
                { label: 'Overview', slug: 'dmx-core-100/desktop-software' },
                { label: 'Windows', slug: 'dmx-core-100/desktop-software/windows' },
                { label: 'macOS', slug: 'dmx-core-100/desktop-software/mac' },
                { label: 'Linux', slug: 'dmx-core-100/desktop-software/linux' },
              ],
            },
            {
              label: 'Customizations',
              items: [
                { label: 'Overview', slug: 'dmx-core-100/customizations' },
                { label: 'Themes', slug: 'dmx-core-100/customizations/themes' },
                { label: 'Menu Background', slug: 'dmx-core-100/customizations/menu-background' },
                { label: 'Main/Home Screen Logo', slug: 'dmx-core-100/customizations/main-home-screen-logo' },
              ],
            },
            {
              label: 'Troubleshooting',
              items: [
                { label: 'Overview', slug: 'dmx-core-100/troubleshooting' },
                { label: 'Re-flash Instructions', slug: 'dmx-core-100/troubleshooting/re-flash-instructions' },
                { label: 'Config Issues', slug: 'dmx-core-100/troubleshooting/config-issues' },
                { label: 'Forgot Admin PIN', slug: 'dmx-core-100/troubleshooting/forgot-admin-pin' },
              ],
            },
            {
              label: 'Common Tasks',
              items: [
                { label: 'Overview', slug: 'dmx-core-100/common-tasks' },
                { label: 'Move Data Between Units', slug: 'dmx-core-100/common-tasks/move-data-between-dmx-core-100-units' },
                { label: 'Play a Cue over OSC', slug: 'dmx-core-100/common-tasks/play-a-cue-over-osc' },
                { label: 'Set a Static IP on the Touchscreen', slug: 'dmx-core-100/common-tasks/set-a-static-ip' },
                { label: 'Upgrade software', link: '/dmx-core-100/configuration/software-updates/' },
              ],
            },
            { label: 'Release Notes', slug: 'dmx-core-100/release-notes' },
          ],
        },
        {
          label: 'DMX Core Pico 2',
          items: [
            { label: 'Overview', slug: 'dmx-core-pico-2' },
            { label: 'FAQ', slug: 'dmx-core-pico-2/faq' },
            { label: 'Pin out', slug: 'dmx-core-pico-2/pin-out' },
            { label: 'Software', slug: 'dmx-core-pico-2/software' },
            { label: 'Errata', slug: 'dmx-core-pico-2/errata' },
            { label: 'Product page', link: 'https://dmxcore.com/pico', attrs: { target: '_blank', rel: 'noopener' } },
          ],
        },
        {
          label: 'DMX Core Pico 2 Re-Mapper',
          items: [
            { label: 'Overview', slug: 'dmx-core-pico-2-re-mapper' },
            { label: 'FAQ', slug: 'dmx-core-pico-2-re-mapper/faq' },
            { label: 'Re-Mapper app', slug: 'dmx-core-pico-2-re-mapper/app' },
            { label: 'Config Utility (command line)', slug: 'dmx-core-pico-2-re-mapper/config-utility' },
            { label: 'Pin out', slug: 'dmx-core-pico-2-re-mapper/pin-out' },
            { label: 'Software', slug: 'dmx-core-pico-2-re-mapper/software' },
            { label: 'Product page', link: 'https://dmxcore.com/pico', attrs: { target: '_blank', rel: 'noopener' } },
          ],
        },
        {
          // Shared USB Interface firmware pages (usb-interface/*). Another product that runs
          // this firmware gets its own group with its hardware pages, linking to these.
          label: 'DMX USB Interface',
          items: [
            { label: 'Overview', slug: 'usb-interface' },
            { label: 'Installing the Firmware', slug: 'usb-interface/installing-firmware' },
            { label: 'DMX Core Pico 2 Ports', slug: 'usb-interface/ports-and-wiring' },
            { label: 'Lighting Software', slug: 'usb-interface/lighting-software' },
            { label: 'USB Network (sACN, Art-Net)', slug: 'usb-interface/usb-network' },
            { label: 'DMX Core USB Interface Utility', slug: 'usb-interface/config-utility' },
            { label: 'Using It with an iPad', slug: 'usb-interface/ipad' },
            { label: 'Settings', slug: 'usb-interface/settings' },
            { label: 'Protocol Specification', slug: 'usb-interface/protocol' },
            { label: 'Troubleshooting', slug: 'usb-interface/troubleshooting' },
            { label: 'FAQ', slug: 'usb-interface/faq' },
            { label: 'Firmware downloads', link: 'https://github.com/DMXCore/USBInterface-Public/releases', attrs: { target: '_blank', rel: 'noopener' } },
            { label: 'Product page', link: 'https://dmxcore.com/usb-interface', attrs: { target: '_blank', rel: 'noopener' } },
          ],
        },
        {
          label: 'DMX Core PoE Control',
          items: [
            { label: 'Overview', slug: 'dmx-core-poe-control' },
            { label: 'Getting Started', slug: 'dmx-core-poe-control/getting-started' },
            { label: 'DMX Core 100 Setup', slug: 'dmx-core-poe-control/dmx-core-100-setup' },
            { label: 'Configuration', slug: 'dmx-core-poe-control/configuration' },
            { label: 'Wiring', slug: 'dmx-core-poe-control/wiring' },
            { label: 'Symetrix and Q-SYS', slug: 'dmx-core-poe-control/symetrix-and-qsys' },
            { label: 'Bitfocus Companion', slug: 'dmx-core-poe-control/bitfocus-companion' },
            { label: 'Firmware Updates', slug: 'dmx-core-poe-control/firmware-updates' },
            { label: 'Troubleshooting', slug: 'dmx-core-poe-control/troubleshooting' },
            { label: 'FAQ', slug: 'dmx-core-poe-control/faq' },
            { label: 'Specifications', slug: 'dmx-core-poe-control/specifications' },
            { label: 'Product page', link: 'https://dmxcore.com/poe-control', attrs: { target: '_blank', rel: 'noopener' } },
          ],
        },
      ],
    }),
  ],
});
