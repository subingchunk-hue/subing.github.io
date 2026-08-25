'use strict';

// 为每个顶级 section（_posts 下一级目录）生成 section 页面，路径如 /保研/
hexo.extend.generator.register('section', function(locals){
  const sections = {};
  locals.posts.forEach(function(post){
    const m = post.source.match(/^_posts\/([^\/]+)\//);
    if (m) sections[m[1]] = true;
  });
  return Object.keys(sections).map(function(section){
    return {
      path: section + '/index.html',
      layout: ['section'],
      data: { section: section, title: section }
    };
  });
});