import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

// Import the MDI font
import '@mdi/font/css/materialdesignicons.css'

import { PurpleTheme } from '@/theme/LightTheme'

export default createVuetify({
  components,
  directives,
  icons: {
    defaultSet: 'mdi', // use the font-based MDI icons
  },
  theme: {
    defaultTheme: 'PurpleTheme',
    themes: {
      PurpleTheme,
    },
  },
})
