import { createVuetify } from "vuetify";
import "@mdi/font/css/materialdesignicons.css";
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";
import PerfectScrollbar from "vue3-perfect-scrollbar";
import VueTablerIcons from "vue-tabler-icons";
import Maska from "maska";
import "vue3-carousel/dist/carousel.css";
import "@/assets/scss/style.scss";
import { VueDraggableNext } from "vue-draggable-next";
import { VTimePicker } from "vuetify/labs/VTimePicker";
import { VTreeview } from "vuetify/labs/VTreeview";
import VueEasyLightbox from "vue-easy-lightbox";
import { createI18n } from "vue-i18n";
import messages from "@/utils/locales/messages";
import VueScrollTo from "vue-scrollto";
import { BLUE_THEME } from "@/theme/LightTheme";
import {
  DARK_BLUE_THEME,
  DARK_AQUA_THEME,
  DARK_ORANGE_THEME,
  DARK_PURPLE_THEME,
  DARK_GREEN_THEME,
  DARK_CYAN_THEME,
} from "@/theme/DarkTheme";

// Mock data adapter is only needed in browser app runtime.
import "../_mockApis";

export default defineNuxtPlugin((nuxtApp) => {
  const vuetify = createVuetify({
    components: {
      ...components,
      draggable: VueDraggableNext,
      VTimePicker,
      VTreeview,
    },
    directives,
    theme: {
      defaultTheme: "BLUE_THEME",
      themes: {
        BLUE_THEME,
        DARK_BLUE_THEME,
        DARK_AQUA_THEME,
        DARK_ORANGE_THEME,
        DARK_PURPLE_THEME,
        DARK_GREEN_THEME,
        DARK_CYAN_THEME,
      },
    },
    defaults: {
      VCard: { rounded: "md", elevation: 10 },
      VTextField: { variant: "outlined", density: "comfortable", color: "primary" },
      VTextarea: { variant: "outlined", density: "comfortable", color: "primary" },
      VSelect: { variant: "outlined", density: "comfortable", color: "primary" },
      VListItem: { minHeight: "45px" },
      VTooltip: { location: "top" },
      VBtn: { style: "text-transform: capitalize; letter-spacing:0", rounded: "md" },
    },
  });

  const i18n = createI18n({
    locale: "en",
    messages,
    silentTranslationWarn: true,
    silentFallbackWarn: true,
  });

  nuxtApp.vueApp.use(vuetify);
  nuxtApp.vueApp.use(PerfectScrollbar);
  nuxtApp.vueApp.use(VueTablerIcons);
  nuxtApp.vueApp.use(Maska);
  nuxtApp.vueApp.use(i18n);
  nuxtApp.vueApp.use(VueEasyLightbox);
  nuxtApp.vueApp.use(VueScrollTo, {
    duration: 1000,
    easing: "ease",
  });
});
