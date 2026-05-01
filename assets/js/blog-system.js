// WordPress-like Blog System
class BlogSystem {
  constructor() {
    this.posts = [];
    this.categories = [];
    this.currentFilter = 'all';
    this.postsPerPage = 9;
    this.currentPage = 1;
    // Inline blog data (works with file:// protocol)
    this.blogData = {
      "posts": [
        {
          "id": "eu-blue-card-2025",
          "title": "EU Blue Card 2025: Complete Guide for Non-EU Professionals",
          "slug": "eu-blue-card-2025",
          "excerpt": "Expert guidance on EU Blue Card applications, eligibility requirements, and what changed in 2025.",
          "content": "The EU Blue Card is Germany's primary pathway for skilled workers from outside the EU/EEA. In 2025, new changes have made it more accessible...",
          "author": "Sarah Johnson",
          "date": "2025-04-12",
          "featured_image": "assets/img/almanya-galeri/153.jpg",
          "category": "visa-guide",
          "tags": ["EU Blue Card", "Visa", "Skilled Workers", "2025"],
          "read_time": 8,
          "status": "published"
        },
        {
          "id": "top-industries-hiring",
          "title": "Top Industries Hiring Foreign Talent in Germany Right Now",
          "slug": "top-industries-hiring",
          "excerpt": "Discover which sectors are actively recruiting international professionals and what roles are in highest demand.",
          "content": "Germany's job market for international talent is booming. Tech, engineering, healthcare, and finance are leading the charge...",
          "author": "David Mueller",
          "date": "2025-04-08",
          "featured_image": "assets/img/almanya-galeri/20900.jpg",
          "category": "career",
          "tags": ["Job Market", "Tech", "Engineering", "Healthcare"],
          "read_time": 6,
          "status": "published"
        },
        {
          "id": "first-30-days-checklist",
          "title": "First 30 Days in Germany: A Practical Checklist",
          "slug": "first-30-days-checklist",
          "excerpt": "Everything you need to do when you arrive in Germany - from registration to opening a bank account.",
          "content": "Your first month in Germany will be busy but manageable with proper planning. Here's what you need to prioritize...",
          "author": "Anna Schmidt",
          "date": "2025-04-02",
          "featured_image": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=700&q=80&fit=crop",
          "category": "settlement",
          "tags": ["Moving to Germany", "Checklist", "Registration", "Residence"],
          "read_time": 10,
          "status": "published"
        },
        {
          "id": "fachkraefteeinwanderungsgesetz-2024",
          "title": "Fachkräfteeinwanderungsgesetz 2024: What Changed and What It Means for You",
          "slug": "fachkraefteeinwanderungsgesetz-2024",
          "excerpt": "A detailed breakdown of Germany's new Skilled Immigration Act and how it affects your visa options.",
          "content": "The Fachkräfteeinwanderungsgesetz (Skilled Immigration Act) implemented in March 2024 fundamentally changed Germany's immigration landscape...",
          "author": "Dr. Klaus Weber",
          "date": "2025-03-28",
          "featured_image": "https://images.unsplash.com/photo-1542343879-e9e1ee0b3f12?w=700&q=80&fit=crop",
          "category": "law-update",
          "tags": ["Immigration Law", "2024", "Fachkräfte", "Policy"],
          "read_time": 12,
          "status": "published"
        },
        {
          "id": "moving-with-family",
          "title": "Moving to Germany with Family: What You Need to Know",
          "slug": "moving-with-family",
          "excerpt": "Complete guide to bringing your spouse and children - requirements, processes, and practical tips.",
          "content": "Relocating your entire family to Germany requires careful planning. This guide covers family reunification requirements...",
          "author": "Elena Rodriguez",
          "date": "2025-03-21",
          "featured_image": "https://images.unsplash.com/photo-1504681869696-d977e0531cf5?w=700&q=80&fit=crop",
          "category": "settlement",
          "tags": ["Family", "Family Reunification", "Children", "Spouse Visa"],
          "read_time": 9,
          "status": "published"
        },
        {
          "id": "learn-german-fast",
          "title": "How to Learn German Fast: The Path from A1 to B2",
          "slug": "learn-german-fast",
          "excerpt": "Proven strategies and resources to accelerate your German language learning and reach B2 fluency.",
          "content": "Learning German as a skilled immigrant doesn't have to take years. With the right approach, you can reach B2 in 12-18 months...",
          "author": "Hans Keller",
          "date": "2025-03-15",
          "featured_image": "https://images.unsplash.com/photo-1507842931343-583f20ee49e3?w=700&q=80&fit=crop",
          "category": "integration",
          "tags": ["German Language", "A1", "B2", "Learning"],
          "read_time": 7,
          "status": "published"
        },
        {
          "id": "german-tech-salary-2025",
          "title": "German Tech Salary Guide 2025: What Developers Really Earn",
          "slug": "german-tech-salary-2025",
          "excerpt": "Real salary data for software developers in Germany - by experience level, city, and specialization.",
          "content": "Based on data from 2024-2025, we break down what tech professionals actually earn in Germany's major cities...",
          "author": "Marcus Bergmann",
          "date": "2025-03-10",
          "featured_image": "https://images.unsplash.com/photo-1552664730-d307ca884978?w=700&q=80&fit=crop",
          "category": "career",
          "tags": ["Salary", "Tech", "Developer", "2025"],
          "read_time": 6,
          "status": "published"
        },
        {
          "id": "job-seeker-visa-germany",
          "title": "Job Seeker Visa Germany: Who Qualifies and How to Apply",
          "slug": "job-seeker-visa-germany",
          "excerpt": "Everything about Germany's 6-month job search visa - eligibility, application process, and insider tips.",
          "content": "The Job Seeker Visa (Jobsuchvisum) is one of the most popular pathways for skilled workers from non-EU countries...",
          "author": "Sophia Weber",
          "date": "2025-03-05",
          "featured_image": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=700&q=80&fit=crop",
          "category": "visa-guide",
          "tags": ["Job Seeker Visa", "Visa", "Job Search", "Germany"],
          "read_time": 8,
          "status": "published"
        },
        {
          "id": "german-healthcare-newcomer",
          "title": "Navigating the German Healthcare System as a Newcomer",
          "slug": "german-healthcare-newcomer",
          "excerpt": "How to register for health insurance, choose a doctor, and understand Germany's healthcare system.",
          "content": "Germany has one of the world's best healthcare systems, but it can be confusing for newcomers. Here's your complete guide...",
          "author": "Dr. Christine Müller",
          "date": "2025-02-28",
          "featured_image": "https://images.unsplash.com/photo-1543269865-cbdf26effbbb?w=700&q=80&fit=crop",
          "category": "integration",
          "tags": ["Healthcare", "Insurance", "Health", "Integration"],
          "read_time": 9,
          "status": "published"
        }
      ],
      "categories": [
        {"id": "all", "name": "All Topics", "slug": "all"},
        {"id": "visa-guide", "name": "Visa Guide", "slug": "visa-guide"},
        {"id": "career", "name": "Career", "slug": "career"},
        {"id": "settlement", "name": "Settlement", "slug": "settlement"},
        {"id": "integration", "name": "Integration", "slug": "integration"},
        {"id": "law-update", "name": "Law Update", "slug": "law-update"}
      ]
    };
  }

  // Load blog data from inline source
  async loadPosts() {
    try {
      this.posts = this.blogData.posts;
      this.categories = this.blogData.categories;
      return this.blogData;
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
  
  console.log('initBlogListPage called');
  console.log('blogSystem.posts:', blogSystem.posts);
  console.log('blogGrid element:', blogGrid);
  
  // Initialize: Show all posts on page load
  if (blogGrid && blogSystem.posts.length > 0) {
    const html = blogSystem.renderBlogCards(blogSystem.posts);
    console.log('Rendering HTML:', html.substring(0, 200));
    blogGrid.innerHTML = html;
    console.log('Initial grid innerHTML set. Grid HTML now:', blogGrid.innerHTML.substring(0, 100));
    console.log('Grid children count:', blogGrid.children.length);
  } else {
    console.log('blogGrid not found or no posts');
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
      console.log('Filter clicked:', filterValue);
      console.log('Available posts:', blogSystem.posts.length);
      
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
      console.log('Filtered posts count:', filteredPosts.length);
      console.log('Filtered posts:', filteredPosts);
      
      if (blogGrid) {
        const html = blogSystem.renderBlogCards(filteredPosts);
        console.log('Rendering filtered HTML:', html.substring(0, 200));
        blogGrid.innerHTML = html;
        console.log('Grid innerHTML set. Grid HTML now:', blogGrid.innerHTML.substring(0, 100));
        console.log('Grid children count:', blogGrid.children.length);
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
