// WordPress-like Blog System
class BlogSystem {
  constructor() {
    this.posts = [];
    this.categories = [];
    this.currentFilter = 'all';
    this.postsPerPage = 9;
    this.currentPage = 1;
  }

  // Fetch blog data from JSON
  async loadPosts() {
    try {
      const response = await fetch('assets/data/blog-posts.json');
      const data = await response.json();
      this.posts = data.posts;
      this.categories = data.categories;
      return data;
    } catch (error) {
      console.error('Error loading blog posts:', error);
      return null;
    }
  }

  // Get posts by category
  getPostsByCategory(categoryId) {
    if (categoryId === 'all') {
      return this.posts;
    }
    return this.posts.filter(post => post.category === categoryId);
  }

  // Get posts by tag
  getPostsByTag(tag) {
    return this.posts.filter(post => post.tags.includes(tag));
  }

  // Search posts
  searchPosts(query) {
    const q = query.toLowerCase();
    return this.posts.filter(post => 
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.tags.some(tag => tag.toLowerCase().includes(q))
    );
  }

  // Get posts by date (archive)
  getPostsByMonth(year, month) {
    return this.posts.filter(post => {
      const date = new Date(post.date);
      return date.getFullYear() === year && (date.getMonth() + 1) === month;
    });
  }

  // Get related posts
  getRelatedPosts(postId, limit = 3) {
    const post = this.posts.find(p => p.id === postId);
    if (!post) return [];
    
    return this.posts
      .filter(p => 
        p.id !== postId && 
        (p.category === post.category || p.tags.some(tag => post.tags.includes(tag)))
      )
      .slice(0, limit);
  }

  // Get post by ID or slug
  getPost(identifier) {
    return this.posts.find(p => p.id === identifier || p.slug === identifier);
  }

  // Get archive (group posts by year/month)
  getArchive() {
    const archive = {};
    this.posts.forEach(post => {
      const date = new Date(post.date);
      const year = date.getFullYear();
      const month = date.toLocaleDateString('en-US', { month: 'long' });
      
      if (!archive[year]) archive[year] = {};
      if (!archive[year][month]) archive[year][month] = [];
      archive[year][month].push(post);
    });
    return archive;
  }

  // Get categories with post count
  getCategoriesWithCount() {
    return this.categories.map(cat => ({
      ...cat,
      count: this.getPostsByCategory(cat.id).length
    }));
  }

  // Render blog cards HTML
  renderBlogCards(posts) {
    return posts.map(post => `
      <a href="blog-post.html?id=${post.id}" data-category="${post.category}" class="blog-card reveal">
        <div class="blog-card-img">
          <img src="${post.featured_image}" alt="${post.title}" loading="lazy">
        </div>
        <div class="blog-card-body">
          <div class="blog-card-tag">${post.category.charAt(0).toUpperCase() + post.category.slice(1).replace('-', ' ')}</div>
          <h3 class="blog-card-title">${post.title}</h3>
          <div class="blog-card-date">${new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
          <div class="blog-card-meta">
            <span class="blog-card-author">By ${post.author}</span>
            <span class="blog-card-read-time">${post.read_time} min read</span>
          </div>
        </div>
      </a>
    `).join('');
  }

  // Render related posts
  renderRelatedPosts(posts) {
    return posts.map(post => `
      <a href="blog-post.html?id=${post.id}" class="related-post-card">
        <img src="${post.featured_image}" alt="${post.title}" loading="lazy">
        <h4>${post.title}</h4>
        <p>${post.excerpt}</p>
        <span class="read-more">Read More →</span>
      </a>
    `).join('');
  }

  // Format date
  formatDate(dateString, format = 'long') {
    const date = new Date(dateString);
    if (format === 'short') {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  }
}

// Initialize blog system
const blogSystem = new BlogSystem();

// Load posts on page load
document.addEventListener('DOMContentLoaded', async function() {
  await blogSystem.loadPosts();
  
  // Initialize blog list page if we're on blog.html
  if (document.querySelector('.blog-list-section')) {
    initBlogListPage();
  }
  
  // Initialize blog post page if we're on blog-post.html
  if (document.querySelector('.blog-post-container')) {
    initBlogPostPage();
  }
});

// Initialize blog list page
function initBlogListPage() {
  const filterButtons = document.querySelectorAll('[data-filter]');
  const blogGrid = document.querySelector('.blog-grid-equal');
  
  // Initialize: Show all posts on page load
  if (blogGrid) {
    blogGrid.innerHTML = blogSystem.renderBlogCards(blogSystem.posts);
  }
  
  // Set "All Topics" button as active by default
  const allButton = document.querySelector('[data-filter="all"]');
  if (allButton) {
    allButton.classList.add('active');
    allButton.style.background = 'var(--blue-deep)';
    allButton.style.color = '#fff';
    allButton.style.borderColor = 'var(--blue-deep)';
  }
  
  filterButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      const filterValue = this.getAttribute('data-filter');
      blogSystem.currentFilter = filterValue;
      
      // Update active button styling
      filterButtons.forEach(btn => {
        btn.classList.remove('active');
        btn.style.background = 'transparent';
        btn.style.color = 'var(--text-mid)';
        btn.style.borderColor = 'var(--border)';
      });
      
      this.classList.add('active');
      this.style.background = 'var(--blue-deep)';
      this.style.color = '#fff';
      this.style.borderColor = 'var(--blue-deep)';
      
      // Filter and render posts
      const filteredPosts = blogSystem.getPostsByCategory(filterValue);
      if (blogGrid) {
        blogGrid.innerHTML = blogSystem.renderBlogCards(filteredPosts);
      }
    });
  });
}

// Initialize blog post page (single post view)
function initBlogPostPage() {
  // Get post ID from URL parameter
  const urlParams = new URLSearchParams(window.location.search);
  const postId = urlParams.get('id');
  
  if (postId) {
    const post = blogSystem.getPost(postId);
    if (post) {
      // Populate post data
      displayPost(post);
      
      // Display related posts
      const relatedPosts = blogSystem.getRelatedPosts(postId);
      const relatedSection = document.querySelector('.related-posts');
      if (relatedSection) {
        relatedSection.innerHTML = blogSystem.renderRelatedPosts(relatedPosts);
      }
    }
  }
}

// Display single blog post
function displayPost(post) {
  // Set page title
  document.title = post.title + ' - Global Wise Blog';
  
  // Update meta tags
  document.querySelector('meta[name="description"]').content = post.excerpt;
  
  // Update post content
  const postContainer = document.querySelector('.blog-post-container');
  if (postContainer) {
    const headerHtml = `
      <div class="post-header">
        <img src="${post.featured_image}" alt="${post.title}" class="post-featured-image">
        <h1>${post.title}</h1>
        <div class="post-meta">
          <span class="post-author">By ${post.author}</span>
          <span class="post-date">${blogSystem.formatDate(post.date)}</span>
          <span class="post-category">${post.category}</span>
          <span class="post-read-time">${post.read_time} min read</span>
        </div>
        <div class="post-tags">
          ${post.tags.map(tag => `<span class="post-tag">${tag}</span>`).join('')}
        </div>
      </div>
      <div class="post-content">
        ${post.content}
      </div>
    `;
    postContainer.innerHTML = headerHtml;
  }
}

// Export for use in other files
window.BlogSystem = BlogSystem;
window.blogSystem = blogSystem;
