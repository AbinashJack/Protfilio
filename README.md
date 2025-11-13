# Portfolio Website

A modern, unique, and fully responsive portfolio website showcasing AS400 development, web design, and full-stack development skills.

## Features

### 🎨 Design
- **Unique Gradient Theme**: Purple and blue gradient color scheme with smooth transitions
- **Animated Background**: Floating geometric shapes for visual interest
- **Glassmorphism Effects**: Modern card designs with backdrop blur
- **Responsive Layout**: Fully responsive across all devices (mobile, tablet, desktop)

### ⚡ Interactions
- **Typing Effect**: Dynamic text animation showcasing different skills
- **Smooth Scrolling**: Seamless navigation between sections
- **Scroll Animations**: Elements fade in as you scroll
- **3D Hover Effects**: Cards tilt on hover for depth
- **Particle System**: Floating particles in the background
- **Interactive Forms**: Animated contact form with validation

### 📱 Sections
1. **Hero Section**: Eye-catching introduction with animated code snippet
2. **About Section**: Personal introduction with highlights and experience badge
3. **Skills Section**: Four categories showing technical expertise:
   - AS400/IBM i (COBOl, CL, DB2, SQL)
   - Web Design (HTML, CSS, JavaScript, UI/UX)
   - Frontend Frameworks (React, Vue, Sass, Tailwind)
   - Tools & Others (Git, APIs, Node.js, Figma)
4. **Projects Section**: 6 featured projects with gradient backgrounds
5. **Contact Section**: Working contact form with social links
6. **Footer**: Clean footer with back-to-top link

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Flexbox, Grid, Animations, Gradients
- **JavaScript (Vanilla)**: No frameworks, pure JS for performance
- **Google Fonts**: Poppins font family

## File Structure

```
Portfolio/
│
├── index.html          # Main HTML file
├── style.css           # All styles and animations
├── script.js           # JavaScript functionality
├── README.md           # This file
│
└── assets/
    ├── images/         # Add your project images here
    └── icons/          # Add custom icons here
```

## Setup Instructions

1. **Download/Clone the repository**
2. **Add Your Content**:
   - Replace placeholder text with your actual information
   - Add your profile picture to `assets/images/`
   - Add project screenshots to `assets/images/`
   - Update contact information in the contact section
   - Update social media links

3. **Customize Colors** (Optional):
   - Open `style.css`
   - Modify CSS variables in the `:root` selector
   - Change gradient colors to match your brand

4. **Open in Browser**:
   - Simply open `index.html` in your web browser
   - No build process or server required!

## Customization Guide

### Change Colors
Edit the CSS variables in `style.css`:
```css
:root {
    --primary-color: #667eea;    /* Change primary color */
    --secondary-color: #764ba2;  /* Change secondary color */
    --accent-color: #f093fb;     /* Change accent color */
}
```

### Add Your Image
Replace the SVG placeholder in the about section with your actual image:
```html
<div class="image-frame">
    <img src="assets/images/your-photo.jpg" alt="Your Name">
</div>
```

### Update Skills
Modify the skill percentages in `index.html`:
```html
<div class="skill-progress" data-progress="90"></div>
```

### Add More Projects
Copy a project card and modify the content:
```html
<div class="project-card">
    <!-- Your project details -->
</div>
```

### Connect Contact Form
To make the contact form functional, integrate with a backend service:
- **EmailJS**: Free email service for static sites
- **Formspree**: Simple form backend
- **Netlify Forms**: If hosting on Netlify
- **Custom Backend**: Node.js/PHP/Python server

## Performance Features

- ✅ Optimized CSS animations
- ✅ Lazy loading support
- ✅ Intersection Observer API for scroll animations
- ✅ Minimal JavaScript for fast loading
- ✅ No external dependencies (except Google Fonts)

## Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## Accessibility Features

- Semantic HTML5 elements
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators for interactive elements
- Responsive text sizes

## Tips for Deployment

### GitHub Pages
1. Push code to GitHub repository
2. Go to Settings → Pages
3. Select branch and save
4. Your site will be live at `https://yourusername.github.io/repository-name`

### Netlify
1. Drag and drop the folder to Netlify
2. Your site is instantly live!

### Custom Domain
- Update the site title and meta tags in `index.html`
- Add your custom domain in hosting settings
- Update social media links

## Future Enhancements

Consider adding:
- [ ] Dark/Light mode toggle
- [ ] Blog section
- [ ] Testimonials section
- [ ] More project details/modal popups
- [ ] Analytics integration
- [ ] SEO optimization
- [ ] Progressive Web App (PWA) features

## Credits

Created with ❤️ by [Your Name]

## License

Free to use for personal and commercial projects. Attribution appreciated but not required.

---

## Need Help?

If you need help customizing this portfolio:
1. Check the code comments in each file
2. Modify one section at a time
3. Test in browser after each change
4. Use browser DevTools for debugging

**Happy Coding! 🚀**
