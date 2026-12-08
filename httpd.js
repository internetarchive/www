#!/usr/bin/env -S deno run --allow-net --allow-read --location=https://archive.org

import httpd from 'https://esm.archive.org/gh/internetarchive/httpd/mod.js'


httpd((req, headers) => {
  if (new URL(req.url).pathname.startsWith('/details/'))
    return new Response(Deno.readTextFileSync('index.html'), { headers })
}, { port: 5555 })
