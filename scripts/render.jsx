import { renderToReadableStream } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from '../src/App.jsx'

export async function render(path) {
  const stream = await renderToReadableStream(<StaticRouter location={path}><App /></StaticRouter>)
  await stream.allReady
  return new Response(stream).text()
}
