import markdownIt from "markdown-it";
import markdownItFootnote from 'markdown-it-footnote'
import markdownItDefList from 'markdown-it-deflist'
import markdownItAttrs from 'markdown-it-attrs'


export default function(eleventyConfig) {
  let markdownLibrary = markdownIt({
    html: true,
  })
    .use(markdownItFootnote)
	.use(markdownItDefList)
	.use(markdownItAttrs)
  	eleventyConfig.setLibrary("md", markdownLibrary);
  	eleventyConfig.addPassthroughCopy("src/assets");
  	eleventyConfig.addPassthroughCopy("src/robots.txt");
	eleventyConfig.addPassthroughCopy("src/feed.xml");
	eleventyConfig.setInputDirectory('src');
	eleventyConfig.setOutputDirectory('dist');
  	eleventyConfig.addGlobalData("permalink", "{{ page.filePathStem }}.html");	
	eleventyConfig.addGlobalData ("buildTime", () => new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York',
		month:"short",
		day: "numeric",
		year:"numeric",
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
        timeZoneName: 'short'
    }).format(new Date()));
	
	eleventyConfig.addCollection("postsFolder", function(collectionApi) {
    return collectionApi.getFilteredByGlob("**/posts/*.md").sort(function(a, b) {
      return b.data.created - a.data.created;
    });
});
}
export const config = {
	markdownTemplateEngine: 'njk',
	htmlTemplateEngine: 'njk',
};