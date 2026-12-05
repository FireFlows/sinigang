export default function(eleventyConfig) {
  	eleventyConfig.addFilter("numCommas", function(value) {return value.toLocaleString()});
  	eleventyConfig.addPassthroughCopy("src/assets");
	eleventyConfig.addPassthroughCopy("src/feed.xml");
	eleventyConfig.setInputDirectory('src');
	eleventyConfig.setOutputDirectory('dist');
  	eleventyConfig.addGlobalData("permalink", "{{ page.filePathStem }}.html");
}
export const config = {
	markdownTemplateEngine: 'njk',
	htmlTemplateEngine: 'njk',
};
