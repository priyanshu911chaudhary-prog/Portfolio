import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import { params } from './catalog'

const root = createRoot(document.getElementById('root')!)
if (params.has('frame')) {
  import('./Preview').then(({ Preview }) => root.render(<Preview />))
} else {
  import('./Lab').then(({ Lab }) => root.render(<Lab />))
}
