# Animation System Documentation

## Overview
This portfolio features a sophisticated, high-standard animation system using multiple advanced techniques including:

- **Intersection Observer Hooks** - Scroll-triggered animations
- **Staggered Animations** - Sequential element animations
- **3D Transforms** - Perspective and depth effects
- **Morphing Animations** - Organic shape transitions
- **Gradient Animations** - Dynamic color transitions
- **Floating Effects** - Continuous motion elements
- **Scale & Hover Effects** - Interactive transformations

## Core Animation Components

### 1. **AnimatedSection**
Triggers animations when element enters viewport.

\`\`\`tsx
<AnimatedSection animation="fadeInUp" delay="delay-1">
  <div>Your content</div>
</AnimatedSection>
\`\`\`

**Available animations:**
- `fadeInUp` - Fade in from bottom
- `fadeInDown` - Fade in from top
- `slideInUp` - Slide up with more distance
- `rotateIn` - Rotate entrance
- `scaleIn` - Scale up entrance

### 2. **StaggeredList**
Creates staggered animations for list items.

\`\`\`tsx
<StaggeredList animation="fadeInUp" staggerDelay={0.1}>
  {items.map((item) => <div>{item}</div>)}
</StaggeredList>
\`\`\`

### 3. **HoverCard**
Adds lift and glow effects on hover.

\`\`\`tsx
<HoverCard glowEffect={true}>
  <Card>Content</Card>
</HoverCard>
\`\`\`

### 4. **GradientTextAnimated**
Animated gradient text that shifts colors.

\`\`\`tsx
<GradientTextAnimated text="Animated Text" animate={true} />
\`\`\`

### 5. **ScrollToTop**
Smooth scroll-to-top button with scale-in animation.

\`\`\`tsx
<ScrollToTop />
\`\`\`

## Utility Classes

### Animation Delays
\`\`\`css
.delay-1 through .delay-8  /* Stagger animations */
\`\`\`

### Hover Effects
\`\`\`css
.hover-lift     /* Translate Y -1 + shadow */
.hover-glow     /* Add glowing shadow */
.perspective    /* Enable 3D perspective */
\`\`\`

## CSS Keyframes

### Available Keyframes
- `fadeInUp` - Opacity + Y transform
- `fadeInDown` - Opacity + Y transform (reverse)
- `fadeInLeft` - Opacity + X transform
- `fadeInRight` - Opacity + X transform (reverse)
- `slideInUp` - Larger slide distance
- `slideInDown` - Reverse slide
- `scaleIn` - Scale from 0.8
- `rotateIn` - Rotate entrance
- `morphPulse` - Organic shape morphing
- `float` - Continuous Y motion
- `gradientShift` - Background position shift

## Performance Tips

1. **Use `will-change` sparingly** - Only on elements that animate frequently
2. **Prefer `transform` and `opacity`** - GPU-accelerated properties
3. **Batch animations** - Use stagger delays instead of all-at-once
4. **Intersection Observer** - Triggers animations only when visible
5. **3D acceleration** - `translate3d()` used for smooth rendering

## Examples

### Hero Section
- Staggered text fade-ins (0-0.5s delays)
- Avatar scale-in with 3D perspective
- Background elements with continuous float animation

### Projects Grid
- Category buttons fade-in with stagger (0.2-0.4s delays)
- Project cards appear with staggered delays
- Hover effects: scale, glow, border color shift

### Experience Timeline
- Timeline dots with pulse animation
- Experience cards with stagger (100ms increments)
- Description bullets animate on hover

### Skills Section
- Skill group cards fade-in with stagger
- Individual skill tags scale on hover
- Smooth hover transitions (300ms)

### Contact Section
- Contact method cards appear with stagger
- Form inputs glow on focus
- Success message fades in

## Browser Support

All animations use standard CSS and are supported in:
- Chrome 60+
- Firefox 55+
- Safari 12.1+
- Edge 79+

Animations gracefully degrade in older browsers - no JS-only fallbacks needed.

## Customization

### Change Animation Duration
Edit in `globals.css`:
\`\`\`css
@keyframes fadeInUp {
  /* Adjust animation here */
}

.animate-fade-in-up {
  animation: fadeInUp 0.6s ease-out forwards;  /* Change 0.6s */
}
\`\`\`

### Add New Animation
\`\`\`css
@keyframes customAnimation {
  from {
    /* Start state */
  }
  to {
    /* End state */
  }
}

.animate-custom {
  animation: customAnimation 0.5s ease-out forwards;
}
\`\`\`

### Adjust Stagger Timing
\`\`\`tsx
<StaggeredList staggerDelay={0.2}>  {/* Increase spacing */}
  {items}
</StaggeredList>
\`\`\`

## Best Practices

✅ **Do**
- Use semantic animation names
- Group related animations
- Test on low-end devices
- Use `reduce-motion` preference

❌ **Don't**
- Animate non-GPU properties
- Create animations longer than 1s (usually)
- Animate on scroll without debounce
- Forget accessibility considerations

## Accessibility

Animations respect `prefers-reduced-motion`:
\`\`\`css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
  }
}
\`\`\`

Users with motion sensitivity will experience minimal animations automatically.
