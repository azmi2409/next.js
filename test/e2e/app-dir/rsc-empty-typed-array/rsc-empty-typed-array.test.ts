import { nextTestSetup } from 'e2e-utils'

describe('rsc-empty-typed-array', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  it('should SSR a page passing an empty typed array next to a long row', async () => {
    const res = await next.fetch('/')
    expect(res.status).toBe(200)
    const $ = await next.render$('/')
    expect($('p').text()).toBe('0 bytes, 40 entries')
  })

  it('should hydrate the page in the browser', async () => {
    const browser = await next.browser('/')
    expect(await browser.elementByCss('p').text()).toBe('0 bytes, 40 entries')
  })
})
