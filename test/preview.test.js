import test from 'node:test'
import assert from 'node:assert/strict'
import {createElement as element} from 'react'
import {renderToStaticMarkup as render} from 'react-dom/server'
import {createServer} from 'vite'
import {MemoryRouter} from 'react-router-dom'

test('preview actions reflect availability', async()=>{
  const server=await createServer({envDir:false,server:{middlewareMode:true,hmr:false,watch:null},
    optimizeDeps:{noDiscovery:true}})
  try {
    const load=async name=>(await server.ssrLoadModule('/src/pages/'+name+'.jsx')).default
    const roster=render(element(MemoryRouter,null,element(await load('CouncilMembersPage'))))
    assert.match(roster,/Experimental roster/)
    assert.match(roster,/href="\/members\/[^"]+"/)
  } finally { await server.close() }
})
