const render = require('../lib/render')

const config = { url: 'http://yoursite.com', sitemap: { path: 'sitemap.xml' } }
const encodedPath = '%E4%B8%AD%E6%96%87%20foo/'
const expectedLoc = `<loc>http://yoursite.com/${encodedPath}</loc>`

const renderPermalink = function(type, permalink) {
  const sitemap = {
    template: `${type}-sitemap.ejs`,
    filename: `${type}-sitemap.xml`,
    data: { items: [{ permalink, updated: new Date(0) }] }
  }
  return render({}, config)(sitemap).then(result => result.data)
}

describe('SEO-friendly sitemap generator: URL encoding', function() {
  const types = ['category', 'page']

  types.forEach(function(type) {
    // Hexo 4 and later return permalinks that are already encoded
    it(`should not encode an already encoded ${type} permalink again`, function() {
      return renderPermalink(type, `http://yoursite.com/${encodedPath}`).then(xml => expect(xml).toContain(expectedLoc))
    })

    // Hexo 3 returns raw permalinks
    it(`should encode a raw ${type} permalink`, function() {
      return renderPermalink(type, 'http://yoursite.com/中文 foo/').then(xml => expect(xml).toContain(expectedLoc))
    })
  })
})
